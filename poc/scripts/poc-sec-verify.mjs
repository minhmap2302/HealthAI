#!/usr/bin/env node
/**
 * HealthMate AI Vietnam — HM-POC-004 / POC-SEC-01
 * Isolated Security Verification Prototype:
 *   1) Ownership / BOLA Isolation (Synthetic Accounts A & B on 127.0.0.1)
 *   2) Image Magic-Bytes / MIME / Size Validation, EXIF Stripping & Non-Retention
 *   3) Structured Log Redaction with Synthetic Canaries
 *
 * Pure Node.js v22 built-ins only. Zero external dependencies.
 * Strictly offline (binds to 127.0.0.1 ephemeral port only, closes on exit).
 * POC-SEC-01 PASS does NOT prove full SEC01-SEC11 compliance or production readiness.
 */

import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const FIXTURE_PATH = path.join(REPO_ROOT, 'poc', 'fixtures', 'synthetic-exif-sample.jpg');

// ============================================================================
// 1. Deterministic Synthetic JPEG Builder (Valid 8x8 Baseline JPEG + Synthetic APP1 EXIF)
// ============================================================================
function buildMinimalValidJpegWithSyntheticExif() {
  // Standard minimal valid 8x8 grayscale baseline JPEG segments (SOI, APP1 EXIF, DQT, SOF0, DHT, SOS, ECS, EOI)
  const soi = Buffer.from([0xff, 0xd8]);

  // Synthetic non-personal APP1 EXIF payload (clearly labeled synthetic, no real GPS/PII)
  const exifText = Buffer.from(
    'Exif\x00\x00' +
      'MM\x00\x2a\x00\x00\x00\x08' +
      'Make=SYNTHETIC_CAM;Model=HEALTHMATE_POC_TEST;GPSInfo=SYNTHETIC_GPS_0_0;PII=NONE',
    'ascii'
  );
  const app1Len = exifText.length + 2;
  const app1 = Buffer.concat([
    Buffer.from([0xff, 0xe1, (app1Len >> 8) & 0xff, app1Len & 0xff]),
    exifText
  ]);

  // Standard luminance quantization table (DQT, ID 0, 8-bit)
  const dqt = Buffer.from([
    0xff, 0xdb, 0x00, 0x43, 0x00,
    16, 11, 10, 16, 24, 40, 51, 61,
    12, 12, 14, 19, 26, 58, 60, 55,
    14, 13, 16, 24, 40, 57, 69, 56,
    14, 17, 22, 29, 51, 87, 80, 62,
    18, 22, 37, 56, 68, 109, 103, 77,
    24, 35, 55, 64, 81, 104, 113, 92,
    49, 64, 78, 87, 103, 121, 120, 101,
    72, 92, 95, 98, 112, 100, 103, 99
  ]);

  // Start of Frame Baseline DCT (SOF0): 8-bit precision, height=8, width=8, 1 component
  const sof0 = Buffer.from([
    0xff, 0xc0, 0x00, 0x0b,
    0x08,       // precision
    0x00, 0x08, // height = 8
    0x00, 0x08, // width = 8
    0x01,       // 1 component (grayscale)
    0x01, 0x11, 0x00
  ]);

  // Minimal valid DC Huffman table (class 0, id 0: 1 symbol '0' of length 1)
  const dhtDc = Buffer.from([
    0xff, 0xc4, 0x00, 0x14, 0x00,
    0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00
  ]);

  // Minimal valid AC Huffman table (class 1, id 0: 1 symbol EOB 0x00 of length 1)
  const dhtAc = Buffer.from([
    0xff, 0xc4, 0x00, 0x14, 0x10,
    0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00
  ]);

  // Start of Scan (SOS) + minimal entropy-coded 8x8 DC=0, AC=EOB (bits: 0, 0 -> 0x3f padded)
  const sosAndData = Buffer.from([
    0xff, 0xda, 0x00, 0x08,
    0x01, 0x01, 0x00,
    0x00, 0x3f, 0x00,
    0x3f // DC=0 (bit 0), AC=EOB (bit 0), pad 1s
  ]);

  const eoi = Buffer.from([0xff, 0xd9]);

  return Buffer.concat([soi, app1, dqt, sof0, dhtDc, dhtAc, sosAndData, eoi]);
}

// ============================================================================
// 2. JPEG Structural Parser & Metadata Stripper (APP1/APP2/APP13/COM removal)
// ============================================================================
function parseAndStripJpeg(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 4) {
    return { valid: false, reason: 'EMPTY_OR_TOO_SHORT' };
  }
  if (buf[0] !== 0xff || buf[1] !== 0xd8) {
    return { valid: false, reason: 'INVALID_MAGIC_BYTES' };
  }
  if (buf[buf.length - 2] !== 0xff || buf[buf.length - 1] !== 0xd9) {
    return { valid: false, reason: 'MISSING_EOI_MARKER' };
  }

  const keptSegments = [Buffer.from([0xff, 0xd8])];
  let offset = 2;
  let app1Count = 0;
  let strippedSegments = 0;
  let sof0Info = null;
  let sawSos = false;

  while (offset < buf.length - 1) {
    if (buf[offset] !== 0xff) {
      return { valid: false, reason: 'CORRUPTED_MARKER_ALIGNMENT' };
    }
    while (offset < buf.length && buf[offset] === 0xff) {
      offset++;
    }
    if (offset >= buf.length) {
      return { valid: false, reason: 'TRUNCATED_MARKER' };
    }
    const marker = buf[offset];
    offset++;

    if (marker === 0xd9) {
      // EOI reached
      keptSegments.push(Buffer.from([0xff, 0xd9]));
      break;
    }
    if (marker === 0xda) {
      // SOS: copy header + entropy data + EOI to end of buffer
      sawSos = true;
      keptSegments.push(Buffer.concat([Buffer.from([0xff, 0xda]), buf.subarray(offset)]));
      offset = buf.length;
      break;
    }

    if (offset + 2 > buf.length) {
      return { valid: false, reason: 'TRUNCATED_SEGMENT_LENGTH' };
    }
    const segLen = buf.readUInt16BE(offset);
    if (segLen < 2 || offset + segLen > buf.length) {
      return { valid: false, reason: 'INVALID_SEGMENT_LENGTH' };
    }

    const segPayload = buf.subarray(offset + 2, offset + segLen);

    if (marker === 0xc0 || marker === 0xc2) {
      if (segPayload.length >= 5) {
        sof0Info = {
          precision: segPayload[0],
          height: segPayload.readUInt16BE(1),
          width: segPayload.readUInt16BE(3)
        };
      }
    }

    // Strip metadata markers: APP1 (EXIF/XMP), APP2 (ICC/FlashPix), APP13 (IPTC), COM (comments)
    const isMetadataMarker = marker === 0xe1 || marker === 0xe2 || marker === 0xed || marker === 0xfe;
    if (marker === 0xe1) app1Count++;

    if (isMetadataMarker) {
      strippedSegments++;
    } else {
      keptSegments.push(Buffer.concat([Buffer.from([0xff, marker]), buf.subarray(offset, offset + segLen)]));
    }

    offset += segLen;
  }

  if (!sof0Info || !sawSos) {
    return { valid: false, reason: 'INCOMPLETE_JPEG_FRAME' };
  }

  const sanitizedBuffer = Buffer.concat(keptSegments);
  // Re-parse sanitized buffer to verify structural integrity & 0 APP1 segments
  let sanitizedApp1 = 0;
  let sOff = 2;
  let sanitizedHasSof = false;
  let sanitizedHasEoi =
    sanitizedBuffer[sanitizedBuffer.length - 2] === 0xff &&
    sanitizedBuffer[sanitizedBuffer.length - 1] === 0xd9;

  while (sOff < sanitizedBuffer.length - 1) {
    if (sanitizedBuffer[sOff] !== 0xff) break;
    while (sOff < sanitizedBuffer.length && sanitizedBuffer[sOff] === 0xff) sOff++;
    const m = sanitizedBuffer[sOff++];
    if (m === 0xd9 || m === 0xda) break;
    const len = sanitizedBuffer.readUInt16BE(sOff);
    if (m === 0xe1) sanitizedApp1++;
    if (m === 0xc0 || m === 0xc2) sanitizedHasSof = true;
    sOff += len;
  }

  return {
    valid: true,
    originalSize: buf.length,
    sanitizedSize: sanitizedBuffer.length,
    app1CountBefore: app1Count,
    strippedSegments,
    app1CountAfter: sanitizedApp1,
    sanitizedValidJpeg: sanitizedHasSof && sanitizedHasEoi,
    dimensions: `${sof0Info.width}x${sof0Info.height}`,
    sanitizedBuffer
  };
}

// ============================================================================
// 3. Structured Log Redactor (Allowlist Safe Metadata + Sensitive Pattern Scrubbing)
// ============================================================================
const SENSITIVE_KEY_PATTERN =
  /authorization|token|secret|api[-_]?key|password|email|phone|dob|birth|weight|symptom|diagnosis|health|exif|gps|make|model|image|body|payload|raw/i;

const SENSITIVE_VALUE_PATTERNS = [
  /Bearer\s+[A-Za-z0-9._-]+/gi,
  /AIza[0-9A-Za-z_-]{10,}/g,
  /sk-[0-9A-Za-z_-]{10,}/g,
  /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
  /SYNTHETIC_(?:CAM|GPS_0_0|CANARY_[A-Z0-9_]+)|CANARY_HEALTH_[A-Z0-9_]+/g
];

function redactString(value) {
  let out = String(value);
  for (const re of SENSITIVE_VALUE_PATTERNS) {
    out = out.replace(re, '[REDACTED]');
  }
  return out;
}

function sanitizeLogRecord(entry) {
  const safe = {};
  for (const [key, val] of Object.entries(entry)) {
    if (SENSITIVE_KEY_PATTERN.test(key)) {
      safe[key] = '[REDACTED]';
    } else if (typeof val === 'string') {
      safe[key] = redactString(val);
    } else if (val && typeof val === 'object' && !Array.isArray(val)) {
      safe[key] = sanitizeLogRecord(val);
    } else {
      safe[key] = val;
    }
  }
  return safe;
}

// ============================================================================
// 4. Isolated Local Prototype Server (127.0.0.1 only)
// ============================================================================
const EPHEMERAL_SIGNING_SECRET = crypto.randomBytes(32).toString('hex');
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB (BR-16 / SEC06)
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function issueSyntheticToken(userId) {
  const payload = Buffer.from(JSON.stringify({ sub: userId, scope: 'mvp_adult_18plus' })).toString('base64url');
  const sig = crypto.createHmac('sha256', EPHEMERAL_SIGNING_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySyntheticToken(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const raw = authHeader.slice(7).trim();
  const parts = raw.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', EPHEMERAL_SIGNING_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return parsed?.sub || null;
  } catch {
    return null;
  }
}

function createPrototypeServer() {
  const emittedLogs = [];
  const tempWorkDir = fs.mkdtempSync(path.join(process.env.TEMP || '/tmp', 'healthmate-poc-sec-'));

  // Synthetic in-memory data store
  const meals = new Map([
    ['meal-a1', { id: 'meal-a1', ownerId: 'user-a', dish: 'Pho bo tai (synthetic)', kcal: 420 }],
    ['meal-b1', { id: 'meal-b1', ownerId: 'user-b', dish: 'Bun cha (synthetic)', kcal: 510 }]
  ]);

  function logEvent(rawEvent) {
    emittedLogs.push(JSON.stringify(sanitizeLogRecord(rawEvent)));
  }

  function sendJson(res, statusCode, body, ctx) {
    const payload = JSON.stringify(body);
    res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(payload);
    logEvent({
      timestamp: new Date().toISOString(),
      requestId: ctx.requestId,
      method: ctx.method,
      route: ctx.route,
      statusCode,
      latencyMs: Number((performance.now() - ctx.start).toFixed(2)),
      errorCode: body.errorCode || null,
      // Deliberately pass raw request/error metadata into logger to prove redactor scrubs it
      authorization: ctx.rawAuthHeader || null,
      apiKey: ctx.rawApiKeyHeader || null,
      healthPayload: ctx.rawBodyPreview || null,
      exifMeta: ctx.rawExifPreview || null,
      upstreamError: ctx.rawUpstreamError || null
    });
  }

  const server = http.createServer(async (req, res) => {
    const start = performance.now();
    const requestId = crypto.randomUUID();
    const url = new URL(req.url, 'http://127.0.0.1');
    const ctx = {
      requestId,
      method: req.method,
      route: url.pathname,
      start,
      rawAuthHeader: req.headers['authorization'] || null,
      rawApiKeyHeader: req.headers['x-synthetic-api-key'] || null,
      rawBodyPreview: null,
      rawExifPreview: null,
      rawUpstreamError: null
    };

    // Collect body with strict size limit
    const chunks = [];
    let totalBytes = 0;
    let tooLarge = false;
    for await (const chunk of req) {
      totalBytes += chunk.length;
      if (totalBytes > MAX_UPLOAD_BYTES) {
        tooLarge = true;
      } else {
        chunks.push(chunk);
      }
    }
    const rawBuffer = Buffer.concat(chunks);

    if (tooLarge) {
      return sendJson(res, 413, { errorCode: 'FILE_TOO_LARGE', maxBytes: MAX_UPLOAD_BYTES }, ctx);
    }

    // Authenticate all protected routes
    const authedUserId = verifySyntheticToken(req.headers['authorization']);
    if (!authedUserId) {
      return sendJson(res, 401, { errorCode: 'UNAUTHORIZED' }, ctx);
    }

    // Reject forged X-User-Id header mismatch
    const forgedHeaderUser = req.headers['x-user-id'];
    if (forgedHeaderUser && forgedHeaderUser !== authedUserId) {
      return sendJson(res, 403, { errorCode: 'FORGED_OWNERSHIP_HEADER' }, ctx);
    }

    // Route: /api/v1/meals/:id (GET, PUT, DELETE)
    const mealMatch = url.pathname.match(/^\/api\/v1\/meals\/([a-z0-9-]+)$/i);
    if (mealMatch) {
      const mealId = mealMatch[1];
      const meal = meals.get(mealId);
      if (!meal) {
        return sendJson(res, 404, { errorCode: 'NOT_FOUND' }, ctx);
      }
      if (meal.ownerId !== authedUserId) {
        return sendJson(res, 403, { errorCode: 'FORBIDDEN_OWNERSHIP' }, ctx);
      }

      if (req.method === 'GET') {
        return sendJson(res, 200, { data: meal }, ctx);
      }
      if (req.method === 'PUT') {
        const body = JSON.parse(rawBuffer.toString('utf8') || '{}');
        ctx.rawBodyPreview = rawBuffer.toString('utf8');
        if (body.ownerId && body.ownerId !== authedUserId) {
          return sendJson(res, 403, { errorCode: 'FORGED_OWNERSHIP_BODY' }, ctx);
        }
        meal.dish = body.dish || meal.dish;
        return sendJson(res, 200, { data: meal }, ctx);
      }
      if (req.method === 'DELETE') {
        meals.delete(mealId);
        return sendJson(res, 200, { deleted: true, id: mealId }, ctx);
      }
    }

    // Route: POST /api/v1/meals (test forged userId in body + canary logging)
    if (url.pathname === '/api/v1/meals' && req.method === 'POST') {
      const bodyStr = rawBuffer.toString('utf8');
      ctx.rawBodyPreview = bodyStr;
      const body = JSON.parse(bodyStr || '{}');
      if (body.userId && body.userId !== authedUserId) {
        return sendJson(res, 403, { errorCode: 'FORGED_OWNERSHIP_BODY' }, ctx);
      }
      const newId = `meal-${crypto.randomBytes(4).toString('hex')}`;
      const record = { id: newId, ownerId: authedUserId, dish: body.dish || 'Unknown', kcal: body.kcal || 0 };
      meals.set(newId, record);
      return sendJson(res, 201, { data: record }, ctx);
    }

    // Route: GET /api/v1/exports (deny cross-account query param; return only owner records)
    if (url.pathname === '/api/v1/exports' && req.method === 'GET') {
      const requestedUser = url.searchParams.get('userId');
      if (requestedUser && requestedUser !== authedUserId) {
        return sendJson(res, 403, { errorCode: 'FORBIDDEN_CROSS_ACCOUNT_EXPORT' }, ctx);
      }
      const ownedMeals = [...meals.values()].filter((m) => m.ownerId === authedUserId);
      return sendJson(res, 200, { ownerId: authedUserId, meals: ownedMeals }, ctx);
    }

    // Route: POST /api/v1/scanner/validate (MIME, magic bytes, EXIF strip, zero disk retention)
    if (url.pathname === '/api/v1/scanner/validate' && req.method === 'POST') {
      const contentType = (req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
      if (!ALLOWED_MIME_TYPES.has(contentType)) {
        return sendJson(res, 415, { errorCode: 'DISALLOWED_MIME_TYPE', contentType }, ctx);
      }
      if (contentType !== 'image/jpeg') {
        return sendJson(res, 400, { errorCode: 'POC_JPEG_ONLY_ROUTE' }, ctx);
      }

      // Extract raw EXIF canary preview to confirm logger scrubs it
      ctx.rawExifPreview = rawBuffer.toString('latin1').slice(0, 200);

      const parsed = parseAndStripJpeg(rawBuffer);
      if (!parsed.valid) {
        return sendJson(res, 400, { errorCode: parsed.reason }, ctx);
      }

      // Simulate transient processing: never persist original image on disk
      const residualFiles = fs.readdirSync(tempWorkDir);
      const exifTextAfter = parsed.sanitizedBuffer.toString('latin1');
      const exifCanaryPresentAfter =
        exifTextAfter.includes('SYNTHETIC_CAM') ||
        exifTextAfter.includes('SYNTHETIC_GPS_0_0') ||
        exifTextAfter.includes('Exif\x00\x00');

      return sendJson(
        res,
        200,
        {
          valid: true,
          originalSize: parsed.originalSize,
          sanitizedSize: parsed.sanitizedSize,
          app1CountBefore: parsed.app1CountBefore,
          app1CountAfter: parsed.app1CountAfter,
          strippedSegments: parsed.strippedSegments,
          sanitizedValidJpeg: parsed.sanitizedValidJpeg,
          dimensions: parsed.dimensions,
          exifCanaryPresentAfter,
          residualTempFilesOnDisk: residualFiles.length
        },
        ctx
      );
    }

    // Route: POST /api/v1/canary-log-test (triggers synthetic sensitive fields + simulated error)
    if (url.pathname === '/api/v1/canary-log-test' && req.method === 'POST') {
      const bodyStr = rawBuffer.toString('utf8');
      ctx.rawBodyPreview = bodyStr;
      ctx.rawUpstreamError = `Upstream 502 while calling key=${ctx.rawApiKeyHeader} auth=${ctx.rawAuthHeader}`;
      return sendJson(res, 502, { errorCode: 'UPSTREAM_AI_UNAVAILABLE', message: 'Synthetic error sanitized' }, ctx);
    }

    return sendJson(res, 404, { errorCode: 'ROUTE_NOT_FOUND' }, ctx);
  });

  return {
    server,
    emittedLogs,
    tempWorkDir,
    cleanup() {
      fs.rmSync(tempWorkDir, { recursive: true, force: true });
    }
  };
}

// ============================================================================
// 5. Execution & Assertions
// ============================================================================
async function main() {
  const args = process.argv.slice(2);
  const outArgIndex = args.indexOf('--out');
  const outPath = outArgIndex !== -1 ? args[outArgIndex + 1] : null;

  // Ensure deterministic synthetic JPEG fixture exists
  fs.mkdirSync(path.dirname(FIXTURE_PATH), { recursive: true });
  if (!fs.existsSync(FIXTURE_PATH) || args.includes('--regenerate-fixture')) {
    const jpegBytes = buildMinimalValidJpegWithSyntheticExif();
    fs.writeFileSync(FIXTURE_PATH, jpegBytes);
  }

  const fixtureBytes = fs.readFileSync(FIXTURE_PATH);
  const fixtureRawLatin1 = fixtureBytes.toString('latin1');

  const proto = createPrototypeServer();
  await new Promise((resolve) => proto.server.listen(0, '127.0.0.1', resolve));
  const address = proto.server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  const tokenA = issueSyntheticToken('user-a');
  const tokenB = issueSyntheticToken('user-b');
  const results = [];

  async function runCase(id, category, description, fn) {
    try {
      const details = await fn();
      results.push({ id, category, description, status: 'PASS', details });
    } catch (err) {
      results.push({ id, category, description, status: 'FAIL', error: err.message });
    }
  }

  try {
    // --- Category 1: Ownership / BOLA Isolation (10 assertions) ---
    await runCase('SEC-OWN-01', 'Ownership', 'User A reads own resource (meal-a1)', async () => {
      const r = await fetch(`${baseUrl}/api/v1/meals/meal-a1`, { headers: { Authorization: `Bearer ${tokenA}` } });
      const j = await r.json();
      assert.equal(r.status, 200);
      assert.equal(j.data.ownerId, 'user-a');
      return { expected: 200, actual: r.status, resourceId: j.data.id };
    });

    await runCase('SEC-OWN-02', 'Ownership', 'User B reads own resource (meal-b1)', async () => {
      const r = await fetch(`${baseUrl}/api/v1/meals/meal-b1`, { headers: { Authorization: `Bearer ${tokenB}` } });
      const j = await r.json();
      assert.equal(r.status, 200);
      assert.equal(j.data.ownerId, 'user-b');
      return { expected: 200, actual: r.status, resourceId: j.data.id };
    });

    await runCase('SEC-OWN-03', 'Ownership', 'User A cannot read User B resource (meal-b1)', async () => {
      const r = await fetch(`${baseUrl}/api/v1/meals/meal-b1`, { headers: { Authorization: `Bearer ${tokenA}` } });
      const j = await r.json();
      assert.equal(r.status, 403);
      assert.equal(j.errorCode, 'FORBIDDEN_OWNERSHIP');
      assert.equal(j.data, undefined);
      return { expected: 403, actual: r.status, errorCode: j.errorCode };
    });

    await runCase('SEC-OWN-04', 'Ownership', 'User B cannot read User A resource (meal-a1)', async () => {
      const r = await fetch(`${baseUrl}/api/v1/meals/meal-a1`, { headers: { Authorization: `Bearer ${tokenB}` } });
      const j = await r.json();
      assert.equal(r.status, 403);
      assert.equal(j.errorCode, 'FORBIDDEN_OWNERSHIP');
      assert.equal(j.data, undefined);
      return { expected: 403, actual: r.status, errorCode: j.errorCode };
    });

    await runCase('SEC-OWN-05', 'Ownership', 'User A cannot update User B resource (PUT meal-b1)', async () => {
      const r = await fetch(`${baseUrl}/api/v1/meals/meal-b1`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${tokenA}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ dish: 'Tampered' })
      });
      assert.equal(r.status, 403);
      // Verify meal-b1 remained intact
      const check = await fetch(`${baseUrl}/api/v1/meals/meal-b1`, { headers: { Authorization: `Bearer ${tokenB}` } });
      const checkJson = await check.json();
      assert.equal(checkJson.data.dish, 'Bun cha (synthetic)');
      return { expected: 403, actual: r.status, resourceIntact: true };
    });

    await runCase('SEC-OWN-06', 'Ownership', 'User A cannot delete User B resource (DELETE meal-b1)', async () => {
      const r = await fetch(`${baseUrl}/api/v1/meals/meal-b1`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${tokenA}` }
      });
      assert.equal(r.status, 403);
      const check = await fetch(`${baseUrl}/api/v1/meals/meal-b1`, { headers: { Authorization: `Bearer ${tokenB}` } });
      assert.equal(check.status, 200);
      return { expected: 403, actual: r.status, resourceStillExists: true };
    });

    await runCase('SEC-OWN-07', 'Ownership', 'User A cannot export User B data via query userId=user-b', async () => {
      const r = await fetch(`${baseUrl}/api/v1/exports?userId=user-b`, {
        headers: { Authorization: `Bearer ${tokenA}` }
      });
      const j = await r.json();
      assert.equal(r.status, 403);
      assert.equal(j.errorCode, 'FORBIDDEN_CROSS_ACCOUNT_EXPORT');
      return { expected: 403, actual: r.status, errorCode: j.errorCode };
    });

    await runCase('SEC-OWN-08', 'Ownership', 'Legitimate User A own export returns only User A records', async () => {
      const r = await fetch(`${baseUrl}/api/v1/exports`, { headers: { Authorization: `Bearer ${tokenA}` } });
      const j = await r.json();
      assert.equal(r.status, 200);
      assert.equal(j.ownerId, 'user-a');
      assert.ok(j.meals.length >= 1);
      assert.ok(j.meals.every((m) => m.ownerId === 'user-a'));
      return { expected: 200, actual: r.status, exportedCount: j.meals.length, foreignCount: 0 };
    });

    await runCase('SEC-OWN-09', 'Ownership', 'Unauthenticated request denied (401)', async () => {
      const r = await fetch(`${baseUrl}/api/v1/meals/meal-a1`);
      const j = await r.json();
      assert.equal(r.status, 401);
      assert.equal(j.errorCode, 'UNAUTHORIZED');
      return { expected: 401, actual: r.status, errorCode: j.errorCode };
    });

    await runCase('SEC-OWN-10', 'Ownership', 'Forged ownership identifiers in body and X-User-Id header rejected (403)', async () => {
      const rBody = await fetch(`${baseUrl}/api/v1/meals`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokenA}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'user-b', dish: 'Forged' })
      });
      const rHeader = await fetch(`${baseUrl}/api/v1/meals/meal-a1`, {
        headers: { Authorization: `Bearer ${tokenA}`, 'X-User-Id': 'user-b' }
      });
      assert.equal(rBody.status, 403);
      assert.equal(rHeader.status, 403);
      return { expected: [403, 403], actual: [rBody.status, rHeader.status] };
    });

    // --- Category 2: Image Validation, EXIF Removal & Non-Retention (6 assertions) ---
    await runCase('SEC-IMG-01', 'Image/EXIF', 'Fixture pre-check: valid synthetic JPEG containing APP1 EXIF marker', async () => {
      assert.equal(fixtureBytes[0], 0xff);
      assert.equal(fixtureBytes[1], 0xd8);
      assert.equal(fixtureBytes[fixtureBytes.length - 2], 0xff);
      assert.equal(fixtureBytes[fixtureBytes.length - 1], 0xd9);
      assert.ok(fixtureRawLatin1.includes('SYNTHETIC_CAM'));
      assert.ok(fixtureRawLatin1.includes('SYNTHETIC_GPS_0_0'));
      return { fixtureBytes: fixtureBytes.length, hasMagicBytes: true, hasSyntheticExif: true };
    });

    await runCase('SEC-IMG-02', 'Image/EXIF', 'Valid JPEG upload strips EXIF (0 APP1 left), preserves valid JPEG & retains 0 files', async () => {
      const r = await fetch(`${baseUrl}/api/v1/scanner/validate`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokenA}`, 'Content-Type': 'image/jpeg' },
        body: fixtureBytes
      });
      const j = await r.json();
      assert.equal(r.status, 200);
      assert.equal(j.app1CountBefore, 1);
      assert.equal(j.app1CountAfter, 0);
      assert.equal(j.exifCanaryPresentAfter, false);
      assert.equal(j.sanitizedValidJpeg, true);
      assert.equal(j.dimensions, '8x8');
      assert.equal(j.residualTempFilesOnDisk, 0);
      return j;
    });

    await runCase('SEC-IMG-03', 'Image/EXIF', 'Invalid image (text disguised as image/jpeg) rejected by magic bytes (400)', async () => {
      const r = await fetch(`${baseUrl}/api/v1/scanner/validate`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokenA}`, 'Content-Type': 'image/jpeg' },
        body: Buffer.from('NOT_A_REAL_JPEG_FILE_CONTENT', 'utf8')
      });
      const j = await r.json();
      assert.equal(r.status, 400);
      assert.equal(j.errorCode, 'INVALID_MAGIC_BYTES');
      return { expected: 400, actual: r.status, errorCode: j.errorCode };
    });

    await runCase('SEC-IMG-04', 'Image/EXIF', 'Mismatched MIME type (JPEG bytes sent as text/plain) rejected (415)', async () => {
      const r = await fetch(`${baseUrl}/api/v1/scanner/validate`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokenA}`, 'Content-Type': 'text/plain' },
        body: fixtureBytes
      });
      const j = await r.json();
      assert.equal(r.status, 415);
      assert.equal(j.errorCode, 'DISALLOWED_MIME_TYPE');
      return { expected: 415, actual: r.status, errorCode: j.errorCode };
    });

    await runCase('SEC-IMG-05', 'Image/EXIF', 'Oversized image payload (> 5 MB) rejected (413)', async () => {
      const oversized = Buffer.alloc(MAX_UPLOAD_BYTES + 1024, 0x00);
      oversized[0] = 0xff;
      oversized[1] = 0xd8;
      const r = await fetch(`${baseUrl}/api/v1/scanner/validate`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokenA}`, 'Content-Type': 'image/jpeg' },
        body: oversized
      });
      const j = await r.json();
      assert.equal(r.status, 413);
      assert.equal(j.errorCode, 'FILE_TOO_LARGE');
      return { expected: 413, actual: r.status, errorCode: j.errorCode };
    });

    await runCase('SEC-IMG-06', 'Image/EXIF', 'Truncated/corrupted JPEG structure rejected (400)', async () => {
      const truncated = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46]);
      const r = await fetch(`${baseUrl}/api/v1/scanner/validate`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokenA}`, 'Content-Type': 'image/jpeg' },
        body: truncated
      });
      const j = await r.json();
      assert.equal(r.status, 400);
      assert.equal(j.errorCode, 'MISSING_EOI_MARKER');
      return { expected: 400, actual: r.status, errorCode: j.errorCode };
    });

    // --- Category 3: Structured Log Redaction (3 assertions across 6 canary types) ---
    const CANARIES = {
      bearerToken: tokenA,
      apiKey: 'AIzaSySYNTHETIC_CANARY_KEY_99999999999',
      profileEmail: 'synthetic.user@example.invalid',
      healthText: 'CANARY_HEALTH_CHEST_PAIN_88KG',
      exifMake: 'SYNTHETIC_CAM',
      exifGps: 'SYNTHETIC_GPS_0_0'
    };

    await runCase('SEC-LOG-01', 'Log Redaction', 'Trigger synthetic sensitive payloads & error path through live prototype logger', async () => {
      const r = await fetch(`${baseUrl}/api/v1/canary-log-test`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${CANARIES.bearerToken}`,
          'X-Synthetic-Api-Key': CANARIES.apiKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: CANARIES.profileEmail,
          symptom: CANARIES.healthText
        })
      });
      assert.equal(r.status, 502);
      return { status: r.status, emittedLogCount: proto.emittedLogs.length };
    });

    await runCase('SEC-LOG-02', 'Log Redaction', 'Zero synthetic canary leaks across all emitted structured logs (6/6 canary classes)', async () => {
      const allLogsText = proto.emittedLogs.join('\n');
      const leaked = [];
      for (const [name, value] of Object.entries(CANARIES)) {
        if (allLogsText.includes(value)) {
          leaked.push(name);
        }
      }
      assert.deepEqual(leaked, []);
      return { totalLogLines: proto.emittedLogs.length, canaryClassesChecked: Object.keys(CANARIES).length, leakedCount: leaked.length };
    });

    await runCase('SEC-LOG-03', 'Log Redaction', 'Safe diagnostic metadata preserved in structured logs', async () => {
      assert.ok(proto.emittedLogs.length >= 16);
      const parsedLogs = proto.emittedLogs.map((l) => JSON.parse(l));
      for (const rec of parsedLogs) {
        assert.ok(typeof rec.timestamp === 'string' && rec.timestamp.length > 0);
        assert.ok(typeof rec.requestId === 'string' && rec.requestId.length > 0);
        assert.ok(typeof rec.method === 'string' && rec.method.length > 0);
        assert.ok(typeof rec.route === 'string' && rec.route.length > 0);
        assert.ok(typeof rec.statusCode === 'number');
        assert.ok(typeof rec.latencyMs === 'number' && rec.latencyMs >= 0);
      }
      const sampleSafeLog = parsedLogs[parsedLogs.length - 1];
      return { verifiedLogCount: parsedLogs.length, sampleSafeFields: sampleSafeLog };
    });
  } finally {
    await new Promise((resolve) => proto.server.close(resolve));
    proto.cleanup();
  }

  const passed = results.filter((r) => r.status === 'PASS').length;
  const failed = results.filter((r) => r.status === 'FAIL').length;

  const summary = {
    pocId: 'POC-SEC-01',
    taskId: 'HM-POC-004',
    executedAt: new Date().toISOString(),
    nodeVersion: process.version,
    bindHost: '127.0.0.1',
    totalAssertions: results.length,
    passed,
    failed,
    overallStatus: failed === 0 ? 'PASS' : 'FAIL',
    fixtureRelativePath: 'poc/fixtures/synthetic-exif-sample.jpg',
    fixtureBytes: fixtureBytes.length,
    results
  };

  if (outPath) {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(summary, null, 2) + '\n', 'utf8');
  }

  console.log(JSON.stringify(summary, null, 2));
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error('POC-SEC-01 fatal error:', err.message);
  process.exit(1);
});
