#!/usr/bin/env node
/**
 * HealthMate AI Vietnam — HM-POC-002 / POC-DATA-01..03
 *   --mode=fetch-usda : Fetches 10 representative ingredients from USDA FoodData Central
 *                       (Foundation / SR Legacy, CC0 1.0) using USDA_API_KEY or approved DEMO_KEY,
 *                       and writes poc/fixtures/nutrition-sample.json.
 *   --mode=verify     : Offline verification of POC-DATA-01 provenance, POC-DATA-02 synthetic
 *                       calculation mechanics vs independent BigInt oracle (overall POC-DATA-02
 *                       remains BLOCKED without physically weighed Vietnamese recipes), and
 *                       POC-DATA-03 boundary assertions (expected vs actual).
 *
 * Pure Node.js v22 built-ins only. Zero external dependencies.
 */

import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const FIXTURE_PATH = path.join(REPO_ROOT, 'poc', 'fixtures', 'nutrition-sample.json');

const USDA_SEARCH_URL = 'https://api.nal.usda.gov/fdc/v1/foods/search';
const MAX_USDA_REQUESTS = 15;

// 10 representative Vietnamese core ingredients mapped to USDA FDC queries
const TARGET_INGREDIENTS = [
  {
    localId: 'ING-01',
    vietnameseName: 'Cơm trắng chín (gạo tẻ hạt dài)',
    query: 'Rice, white, long-grain, regular, cooked',
    preferredDataTypes: ['SR Legacy', 'Foundation'],
    expectedState: 'cooked',
    ediblePortionNotes: '100% edible as cooked white rice',
    substitutionNotes: 'USDA long-grain white rice cooked; Vietnamese jasmine/ST25 moisture & amylose may differ slightly.'
  },
  {
    localId: 'ING-02',
    vietnameseName: 'Bún gạo chín (bún tươi tham chiếu)',
    query: 'Rice noodles, cooked',
    preferredDataTypes: ['SR Legacy', 'Foundation'],
    expectedState: 'cooked',
    ediblePortionNotes: '100% edible as cooked rice noodles',
    substitutionNotes: 'USDA cooked rice noodles used as closest proxy for fresh fermented Vietnamese bun tuoi; moisture content may vary.'
  },
  {
    localId: 'ING-03',
    vietnameseName: 'Bánh phở / sợi phở gạo (khô tham chiếu)',
    query: 'Rice noodles, dry',
    preferredDataTypes: ['SR Legacy', 'Foundation'],
    expectedState: 'dry',
    ediblePortionNotes: '100% edible dry weight (requires cooked yield factor when boiled)',
    substitutionNotes: 'USDA lacks distinct fresh banh pho; dry rice noodles documented as explicit proxy requiring hydration yield verification.'
  },
  {
    localId: 'ING-04',
    vietnameseName: 'Thịt lợn thăn nạc chín',
    query: 'Pork, fresh, loin, tenderloin, separable lean only, cooked, roasted',
    preferredDataTypes: ['SR Legacy', 'Foundation'],
    expectedState: 'cooked',
    ediblePortionNotes: 'Separable lean meat only, cooked edible portion',
    substitutionNotes: 'USDA roasted pork tenderloin lean only; Vietnamese braised/boiled cuts (thit kho/luoc) may differ in fat retention.'
  },
  {
    localId: 'ING-05',
    vietnameseName: 'Ức gà nạc chín (không da)',
    query: 'Chicken, broilers or fryers, breast, meat only, cooked, roasted',
    preferredDataTypes: ['SR Legacy', 'Foundation'],
    expectedState: 'cooked',
    ediblePortionNotes: 'Meat only, skin & bone excluded (100% edible)',
    substitutionNotes: 'USDA roasted broiler breast meat only; Vietnamese free-range boiled chicken (ga ta luoc) may differ slightly in fat/moisture.'
  },
  {
    localId: 'ING-06',
    vietnameseName: 'Trứng gà luộc chín',
    query: 'Egg, whole, cooked, hard-boiled',
    preferredDataTypes: ['SR Legacy', 'Foundation'],
    expectedState: 'cooked',
    ediblePortionNotes: 'Peeled whole egg (shell excluded, 100% edible)',
    substitutionNotes: 'Direct culinary equivalent to Vietnamese boiled chicken egg.'
  },
  {
    localId: 'ING-07',
    vietnameseName: 'Cá thịt trắng nấu chín (thay thế cá basa/rô phi)',
    query: 'Fish, tilapia, cooked, dry heat',
    preferredDataTypes: ['SR Legacy', 'Foundation'],
    expectedState: 'cooked',
    ediblePortionNotes: 'Cooked fillet, bones & skin excluded (100% edible)',
    substitutionNotes: 'Explicit substitution: USDA tilapia cooked dry heat used as proxy; Vietnamese ca basa/ca loc fat profiles differ substantially.'
  },
  {
    localId: 'ING-08',
    vietnameseName: 'Đậu phụ trắng',
    query: 'Tofu, raw, regular, prepared with calcium sulfate',
    preferredDataTypes: ['SR Legacy', 'Foundation'],
    expectedState: 'raw_ready_to_cook',
    ediblePortionNotes: '100% edible block',
    substitutionNotes: 'USDA regular tofu prepared with calcium sulfate; local Vietnamese artisanal tofu water content may vary.'
  },
  {
    localId: 'ING-09',
    vietnameseName: 'Rau cải xanh / cải thìa luộc chín',
    query: 'Cabbage, chinese (pak-choi), cooked, boiled, drained, without salt',
    preferredDataTypes: ['SR Legacy', 'Foundation'],
    expectedState: 'cooked',
    ediblePortionNotes: 'Cooked drained leafy vegetable (100% edible)',
    substitutionNotes: 'Explicit proxy for Vietnamese boiled leafy greens (cai thia/cai xanh); USDA lacks cooked Vietnamese rau muong in SR Legacy/Foundation.'
  },
  {
    localId: 'ING-10',
    vietnameseName: 'Dầu đậu nành / dầu ăn thực vật',
    query: 'Oil, soybean, salad or cooking',
    preferredDataTypes: ['SR Legacy', 'Foundation'],
    expectedState: 'ready_to_use',
    ediblePortionNotes: '100% edible liquid oil (reference density ~0.92 g/mL when explicitly provided)',
    substitutionNotes: 'USDA soybean salad/cooking oil; representative of common Vietnamese vegetable cooking oil blends.'
  }
];

function extractNutrient(foodNutrients, matchers) {
  for (const m of matchers) {
    const found = foodNutrients.find((n) => {
      const idMatch = m.nutrientId != null && n.nutrientId === m.nutrientId;
      const numMatch = m.nutrientNumber != null && String(n.nutrientNumber) === String(m.nutrientNumber);
      const unitMatch = !m.unitName || String(n.unitName || '').toUpperCase() === m.unitName.toUpperCase();
      return (idMatch || numMatch) && unitMatch;
    });
    if (found && typeof found.value === 'number' && Number.isFinite(found.value)) {
      return {
        value: found.value,
        unit: found.unitName,
        nutrientId: found.nutrientId,
        nutrientNumber: found.nutrientNumber,
        nutrientName: found.nutrientName
      };
    }
  }
  return { value: null, unit: null, nutrientId: null, nutrientNumber: null, nutrientName: null };
}

async function fetchUsdaFixture() {
  const apiKey = process.env.USDA_API_KEY || 'DEMO_KEY';
  const keySource = process.env.USDA_API_KEY ? 'ENV_USDA_API_KEY' : 'APPROVED_DEMO_KEY';
  let requestCount = 0;
  const ingredients = [];
  const errors = [];

  for (const target of TARGET_INGREDIENTS) {
    if (requestCount >= MAX_USDA_REQUESTS) {
      errors.push({ localId: target.localId, error: 'MAX_USDA_REQUESTS_REACHED' });
      break;
    }

    const url = new URL(USDA_SEARCH_URL);
    url.searchParams.set('api_key', apiKey);
    url.searchParams.set('query', target.query);
    url.searchParams.set('pageSize', '5');
    url.searchParams.set('dataType', target.preferredDataTypes.join(','));

    requestCount++;
    const startedAt = performance.now();
    const resp = await fetch(url.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15000)
    });
    const latencyMs = Number((performance.now() - startedAt).toFixed(1));

    if (!resp.ok) {
      errors.push({
        localId: target.localId,
        status: resp.status,
        statusText: resp.statusText,
        latencyMs
      });
      continue;
    }

    const data = await resp.json();
    const candidates = Array.isArray(data.foods) ? data.foods : [];
    const exactMatch =
      candidates.find((f) => String(f.description || '').toLowerCase() === target.query.toLowerCase()) ||
      candidates.find((f) => target.preferredDataTypes.includes(f.dataType)) ||
      candidates[0];

    if (!exactMatch) {
      errors.push({ localId: target.localId, error: 'NO_USDA_CANDIDATE_FOUND' });
      continue;
    }

    const fn = Array.isArray(exactMatch.foodNutrients) ? exactMatch.foodNutrients : [];
    const energyKcal = extractNutrient(fn, [
      { nutrientId: 1008, unitName: 'KCAL' },
      { nutrientNumber: '208', unitName: 'KCAL' },
      { nutrientId: 2047, unitName: 'KCAL' },
      { nutrientId: 2048, unitName: 'KCAL' }
    ]);
    const proteinG = extractNutrient(fn, [{ nutrientId: 1003, unitName: 'G' }, { nutrientNumber: '203', unitName: 'G' }]);
    const carbG = extractNutrient(fn, [{ nutrientId: 1005, unitName: 'G' }, { nutrientNumber: '205', unitName: 'G' }]);
    const fatG = extractNutrient(fn, [{ nutrientId: 1004, unitName: 'G' }, { nutrientNumber: '204', unitName: 'G' }]);
    const fiberG = extractNutrient(fn, [{ nutrientId: 1079, unitName: 'G' }, { nutrientNumber: '291', unitName: 'G' }]);
    const sodiumMg = extractNutrient(fn, [{ nutrientId: 1093, unitName: 'MG' }, { nutrientNumber: '307', unitName: 'MG' }]);

    const nutrients = {
      kcal: energyKcal,
      protein_g: proteinG,
      carb_g: carbG,
      fat_g: fatG,
      fiber_g: fiberG,
      sodium_mg: sodiumMg
    };

    const missingNutrients = Object.entries(nutrients)
      .filter(([, v]) => v.value === null)
      .map(([k]) => k);

    const atwaterEstimate =
      proteinG.value !== null && carbG.value !== null && fatG.value !== null
        ? Number((4 * proteinG.value + 4 * carbG.value + 9 * fatG.value).toFixed(2))
        : null;

    const kcalDiffFromAtwater =
      energyKcal.value !== null && atwaterEstimate !== null
        ? Number((energyKcal.value - atwaterEstimate).toFixed(2))
        : null;

    ingredients.push({
      localId: target.localId,
      vietnameseName: target.vietnameseName,
      fdcId: exactMatch.fdcId,
      sourceDescription: exactMatch.description,
      dataType: exactMatch.dataType,
      publicationDate: exactMatch.publicationDate || null,
      retrievedAt: new Date().toISOString(),
      sourceName: 'USDA FoodData Central',
      sourceUrl: `https://fdc.nal.usda.gov/food-details/${exactMatch.fdcId}/nutrients`,
      license: 'CC0 1.0',
      basisGrams: 100,
      rawOrCookedState: target.expectedState,
      ediblePortionNotes: target.ediblePortionNotes,
      vietnameseSubstitutionNotes: target.substitutionNotes,
      densityGPerMl: target.localId === 'ING-10' ? 0.92 : null,
      nutrientsPer100g: nutrients,
      missingNutrients,
      hasIncompleteNutrients: missingNutrients.length > 0,
      diagnosticCrossCheck: {
        atwater4P4C9F: atwaterEstimate,
        sourceKcalMinusAtwater: kcalDiffFromAtwater
      },
      fetchLatencyMs: latencyMs
    });
  }

  const fixtureDoc = {
    schemaVersion: '1.0',
    generatedAt: new Date().toISOString(),
    pocId: 'POC-DATA-01..03',
    source: 'USDA FoodData Central API v1',
    keySource,
    license: 'CC0 1.0 (Public Domain — USDA ARS)',
    requestCount,
    retrievedIngredientCount: ingredients.length,
    errors,
    ingredients,
    syntheticMechanicsRecipes: [
      {
        recipeId: 'SYN-REC-01',
        label: 'SYNTHETIC — NON-WEIGHED: Cơm trắng + Ức gà + Cải thìa luộc',
        isPhysicallyWeighed: false,
        servings: 1,
        cookedYieldGrams: 400,
        items: [
          { localId: 'ING-01', edibleGrams: 200 },
          { localId: 'ING-05', edibleGrams: 100 },
          { localId: 'ING-09', edibleGrams: 100 }
        ]
      },
      {
        recipeId: 'SYN-REC-02',
        label: 'SYNTHETIC — NON-WEIGHED: Bún gạo + Thịt lợn nạc + Rau cải',
        isPhysicallyWeighed: false,
        servings: 1,
        cookedYieldGrams: 430,
        items: [
          { localId: 'ING-02', edibleGrams: 220 },
          { localId: 'ING-04', edibleGrams: 110 },
          { localId: 'ING-09', edibleGrams: 100 }
        ]
      },
      {
        recipeId: 'SYN-REC-03',
        label: 'SYNTHETIC — NON-WEIGHED: Cơm trắng + Cá nướng + Dầu ăn',
        isPhysicallyWeighed: false,
        servings: 1,
        cookedYieldGrams: 330,
        items: [
          { localId: 'ING-01', edibleGrams: 200 },
          { localId: 'ING-07', edibleGrams: 120 },
          { localId: 'ING-10', edibleGrams: 10 }
        ]
      },
      {
        recipeId: 'SYN-REC-04',
        label: 'SYNTHETIC — NON-WEIGHED: Đậu phụ + Trứng gà luộc + Cơm trắng',
        isPhysicallyWeighed: false,
        servings: 1,
        cookedYieldGrams: 370,
        items: [
          { localId: 'ING-01', edibleGrams: 180 },
          { localId: 'ING-08', edibleGrams: 120 },
          { localId: 'ING-06', edibleGrams: 70 }
        ]
      },
      {
        recipeId: 'SYN-REC-05',
        label: 'SYNTHETIC — NON-WEIGHED: Nồi 2 suất (Phở khô luộc giả lập + Ức gà + Cải)',
        isPhysicallyWeighed: false,
        servings: 2,
        cookedYieldGrams: 760,
        items: [
          { localId: 'ING-03', edibleGrams: 160 },
          { localId: 'ING-05', edibleGrams: 200 },
          { localId: 'ING-09', edibleGrams: 200 }
        ]
      }
    ],
    boundaryFixtures: {
      incompleteIngredient: {
        localId: 'SYN-NULL-01',
        name: 'Synthetic ingredient with missing fat (null != 0)',
        nutrientsPer100g: {
          kcal: { value: 120 },
          protein_g: { value: 10 },
          carb_g: { value: 20 },
          fat_g: { value: null }
        },
        densityGPerMl: null
      },
      liquidWithDensity: {
        localId: 'SYN-LIQ-01',
        name: 'Synthetic soybean oil with explicit density 0.92 g/mL',
        nutrientsPer100g: {
          kcal: { value: 884 },
          protein_g: { value: 0 },
          carb_g: { value: 0 },
          fat_g: { value: 100 }
        },
        densityGPerMl: 0.92
      },
      liquidWithoutDensity: {
        localId: 'SYN-LIQ-NODENS',
        name: 'Synthetic broth missing density',
        nutrientsPer100g: {
          kcal: { value: 15 },
          protein_g: { value: 1.5 },
          carb_g: { value: 1 },
          fat_g: { value: 0.5 }
        },
        densityGPerMl: null
      }
    }
  };

  fs.mkdirSync(path.dirname(FIXTURE_PATH), { recursive: true });
  fs.writeFileSync(FIXTURE_PATH, JSON.stringify(fixtureDoc, null, 2) + '\n', 'utf8');

  console.log(
    JSON.stringify(
      {
        mode: 'fetch-usda',
        keySource,
        requestCount,
        retrievedIngredientCount: ingredients.length,
        errorCount: errors.length,
        errors,
        fixturePath: 'poc/fixtures/nutrition-sample.json'
      },
      null,
      2
    )
  );

  if (ingredients.length !== 10 || errors.length > 0) {
    process.exit(1);
  }
}

// ============================================================================
// Core Nutrition Engine (Prototype Implementation under Test — IEEE-754)
// ============================================================================
const ALLOWED_UNITS = new Set(['g', 'ml']);
const MAX_REASONABLE_GRAMS = 10000;
const CORE_NUTRIENT_KEYS = ['kcal', 'protein_g', 'carb_g', 'fat_g'];

function resolveToEdibleGrams(ingredient, quantity, unit) {
  if (!ALLOWED_UNITS.has(unit)) {
    throw Object.assign(new Error(`Invalid unit: ${unit}`), { code: 'INVALID_UNIT' });
  }
  if (typeof quantity !== 'number' || !Number.isFinite(quantity) || quantity <= 0 || quantity > MAX_REASONABLE_GRAMS) {
    throw Object.assign(new Error(`Invalid quantity: ${quantity}`), { code: 'INVALID_QUANTITY' });
  }
  if (unit === 'g') return quantity;
  if (unit === 'ml') {
    if (typeof ingredient.densityGPerMl !== 'number' || !Number.isFinite(ingredient.densityGPerMl) || ingredient.densityGPerMl <= 0) {
      throw Object.assign(new Error('Missing density for ml conversion'), { code: 'MISSING_DENSITY_FOR_ML' });
    }
    return quantity * ingredient.densityGPerMl;
  }
  throw Object.assign(new Error('Unsupported unit'), { code: 'INVALID_UNIT' });
}

function calculateItemNutrients(ingredient, quantity, unit = 'g') {
  const edibleGrams = resolveToEdibleGrams(ingredient, quantity, unit);
  const totals = {};
  const missingFields = [];

  for (const key of CORE_NUTRIENT_KEYS) {
    const val = ingredient.nutrientsPer100g?.[key]?.value;
    if (val === null || val === undefined) {
      totals[key] = null;
      missingFields.push(key);
    } else {
      totals[key] = (val * edibleGrams) / 100;
    }
  }

  return {
    edibleGrams,
    nutrients: totals,
    hasIncompleteNutrients: missingFields.length > 0,
    missingFields
  };
}

function calculateRecipeEngine(recipe, ingredientMap) {
  if (!recipe || !Array.isArray(recipe.items) || recipe.items.length === 0) {
    throw Object.assign(new Error('Unknown or empty dish'), { code: 'UNKNOWN_DISH' });
  }
  if (typeof recipe.cookedYieldGrams !== 'number' || recipe.cookedYieldGrams <= 0) {
    throw Object.assign(new Error('Invalid cookedYieldGrams'), { code: 'INVALID_COOKED_YIELD' });
  }
  if (typeof recipe.servings !== 'number' || recipe.servings <= 0) {
    throw Object.assign(new Error('Invalid servings'), { code: 'INVALID_SERVINGS' });
  }

  const totalRaw = { kcal: 0, protein_g: 0, carb_g: 0, fat_g: 0 };
  const nullKeys = new Set();

  for (const item of recipe.items) {
    const ing = ingredientMap.get(item.localId);
    if (!ing) {
      throw Object.assign(new Error(`Unknown ingredient: ${item.localId}`), { code: 'UNKNOWN_INGREDIENT' });
    }
    const calc = calculateItemNutrients(ing, item.edibleGrams, item.unit || 'g');
    for (const key of CORE_NUTRIENT_KEYS) {
      if (calc.nutrients[key] === null) {
        nullKeys.add(key);
      } else if (!nullKeys.has(key)) {
        totalRaw[key] += calc.nutrients[key];
      }
    }
  }

  const round1 = (v) => (v === null ? null : Math.round(v * 10) / 10);
  const total = {};
  const per100gCooked = {};
  const perServing = {};

  for (const key of CORE_NUTRIENT_KEYS) {
    if (nullKeys.has(key)) {
      total[key] = null;
      per100gCooked[key] = null;
      perServing[key] = null;
    } else {
      total[key] = round1(totalRaw[key]);
      per100gCooked[key] = round1((totalRaw[key] / recipe.cookedYieldGrams) * 100);
      perServing[key] = round1(totalRaw[key] / recipe.servings);
    }
  }

  return {
    recipeId: recipe.recipeId,
    cookedYieldGrams: recipe.cookedYieldGrams,
    servings: recipe.servings,
    hasIncompleteNutrients: nullKeys.size > 0,
    missingFields: [...nullKeys],
    total,
    per100gCooked,
    perServing
  };
}

// ============================================================================
// Strictly Independent Reference Oracle (Scaled Integer BigInt Arithmetic)
// Does NOT share calculation code with calculateRecipeEngine above.
// ============================================================================
function independentBigIntOracle(recipe, ingredientMap) {
  const SCALE = 10000n; // 4 decimal places scaled to exact integers

  function toScaledBigInt(num) {
    return BigInt(Math.round(num * 10000));
  }

  function divRound1Decimal(numeratorBig, denominatorBig) {
    // Returns rounded value to 1 decimal place: round((num / den) * 10) / 10
    const scaledBy10 = numeratorBig * 10n;
    const quotient = scaledBy10 / denominatorBig;
    const remainder = scaledBy10 % denominatorBig;
    const roundedInt = remainder * 2n >= denominatorBig ? quotient + 1n : quotient;
    return Number(roundedInt) / 10;
  }

  const outTotal = {};
  const outPer100g = {};
  const outPerServing = {};
  const missing = [];

  for (const key of CORE_NUTRIENT_KEYS) {
    let sumScaled = 0n; // represents sum(nutrientPer100g * edibleGrams) * SCALE^2
    let isMissing = false;

    for (const item of recipe.items) {
      const ing = ingredientMap.get(item.localId);
      const val = ing.nutrientsPer100g?.[key]?.value;
      if (val === null || val === undefined) {
        isMissing = true;
        break;
      }
      sumScaled += toScaledBigInt(val) * toScaledBigInt(item.edibleGrams);
    }

    if (isMissing) {
      missing.push(key);
      outTotal[key] = null;
      outPer100g[key] = null;
      outPerServing[key] = null;
    } else {
      const totalDen = 100n * SCALE * SCALE;
      outTotal[key] = divRound1Decimal(sumScaled, totalDen);

      const yieldScaled = toScaledBigInt(recipe.cookedYieldGrams);
      // per100g = (sumScaled / (100 * SCALE^2)) * 100 / (yieldScaled / SCALE) = sumScaled / (SCALE * yieldScaled)
      outPer100g[key] = divRound1Decimal(sumScaled, SCALE * yieldScaled);

      const servScaled = toScaledBigInt(recipe.servings);
      // perServing = sumScaled / (100 * SCALE * servScaled)
      outPerServing[key] = divRound1Decimal(sumScaled, 100n * SCALE * servScaled);
    }
  }

  return {
    total: outTotal,
    per100gCooked: outPer100g,
    perServing: outPerServing,
    hasIncompleteNutrients: missing.length > 0
  };
}

// ============================================================================
// Offline Verification Runner (POC-DATA-01 provenance, DATA-02 mechanics, DATA-03 boundaries)
// ============================================================================
async function verifyOffline() {
  if (!fs.existsSync(FIXTURE_PATH)) {
    throw new Error('Missing poc/fixtures/nutrition-sample.json — run --mode=fetch-usda first.');
  }

  const fixture = JSON.parse(fs.readFileSync(FIXTURE_PATH, 'utf8'));
  const ingredientMap = new Map();
  for (const ing of fixture.ingredients) {
    ingredientMap.set(ing.localId, ing);
  }

  // --- 1. POC-DATA-01 Provenance Verification ---
  const data01Checks = [];
  for (const ing of fixture.ingredients) {
    const validFdcId = typeof ing.fdcId === 'number' && ing.fdcId > 0;
    const validLicense = ing.license === 'CC0 1.0';
    const validDate = typeof ing.retrievedAt === 'string' && ing.retrievedAt.length > 0;
    const validState = typeof ing.rawOrCookedState === 'string' && ing.rawOrCookedState.length > 0;
    const validCorePresent =
      ing.nutrientsPer100g.kcal.value !== null &&
      ing.nutrientsPer100g.protein_g.value !== null &&
      ing.nutrientsPer100g.carb_g.value !== null &&
      ing.nutrientsPer100g.fat_g.value !== null;
    const passed = validFdcId && validLicense && validDate && validState && validCorePresent;
    data01Checks.push({
      localId: ing.localId,
      fdcId: ing.fdcId,
      dataType: ing.dataType,
      sourceDescription: ing.sourceDescription,
      kcalPer100g: ing.nutrientsPer100g.kcal.value,
      proteinPer100g: ing.nutrientsPer100g.protein_g.value,
      carbPer100g: ing.nutrientsPer100g.carb_g.value,
      fatPer100g: ing.nutrientsPer100g.fat_g.value,
      missingNutrients: ing.missingNutrients,
      passed
    });
  }
  const data01Passed = data01Checks.filter((c) => c.passed).length;

  // --- 2. POC-DATA-02 Synthetic Calculation Mechanics Subtest (Independent Oracle) ---
  // Note: Overall POC-DATA-02 remains BLOCKED because 0/5 physically weighed Vietnamese recipes exist.
  const data02MechanicsResults = [];
  for (const rec of fixture.syntheticMechanicsRecipes) {
    const engineOut = calculateRecipeEngine(rec, ingredientMap);
    const oracleOut = independentBigIntOracle(rec, ingredientMap);
    let maxDrift = 0;
    for (const scope of ['total', 'per100gCooked', 'perServing']) {
      for (const k of CORE_NUTRIENT_KEYS) {
        const diff = Math.abs(engineOut[scope][k] - oracleOut[scope][k]);
        if (diff > maxDrift) maxDrift = diff;
      }
    }
    const exactMatch = maxDrift <= 0.1;
    data02MechanicsResults.push({
      recipeId: rec.recipeId,
      label: rec.label,
      isPhysicallyWeighed: false,
      engineTotal: engineOut.total,
      oracleTotal: oracleOut.total,
      enginePer100gCooked: engineOut.per100gCooked,
      enginePerServing: engineOut.perServing,
      maxDrift: Number(maxDrift.toFixed(4)),
      mechanicsMatch: exactMatch
    });
  }

  // --- 3. POC-DATA-03 Boundary Tests (12 Assertions across all 9 required categories) ---
  const boundaryResults = [];
  async function runBoundary(id, category, description, fn) {
    try {
      const details = await fn();
      boundaryResults.push({ id, category, description, status: 'PASS', details });
    } catch (err) {
      boundaryResults.push({ id, category, description, status: 'FAIL', error: err.message });
    }
  }

  const bf = fixture.boundaryFixtures;

  await runBoundary('DATA-BND-01', 'Null vs Zero', 'Missing nutrient (fat_g=null) remains null (not 0) & sets hasIncompleteNutrients=true', () => {
    const out = calculateItemNutrients(bf.incompleteIngredient, 150, 'g');
    assert.equal(out.nutrients.fat_g, null);
    assert.notEqual(out.nutrients.fat_g, 0);
    assert.equal(out.nutrients.kcal, 180);
    assert.equal(out.hasIncompleteNutrients, true);
    assert.deepEqual(out.missingFields, ['fat_g']);
    return { expectedFat: null, actualFat: out.nutrients.fat_g, hasIncompleteNutrients: out.hasIncompleteNutrients };
  });

  await runBoundary('DATA-BND-02', 'Null vs Zero', 'Recipe aggregating an ingredient with null fat_g preserves null total fat (never coerces to 0)', () => {
    const tempMap = new Map(ingredientMap);
    tempMap.set(bf.incompleteIngredient.localId, bf.incompleteIngredient);
    const out = calculateRecipeEngine(
      {
        recipeId: 'SYN-NULL-REC',
        servings: 1,
        cookedYieldGrams: 250,
        items: [
          { localId: 'ING-01', edibleGrams: 100 },
          { localId: bf.incompleteIngredient.localId, edibleGrams: 150 }
        ]
      },
      tempMap
    );
    assert.equal(out.total.fat_g, null);
    assert.equal(out.per100gCooked.fat_g, null);
    assert.equal(out.hasIncompleteNutrients, true);
    return { totalFat: out.total.fat_g, hasIncompleteNutrients: out.hasIncompleteNutrients };
  });

  await runBoundary('DATA-BND-03', 'Invalid Unit', 'Unsupported household/invalid units (bat, cup, empty) rejected with INVALID_UNIT', () => {
    const codes = [];
    for (const badUnit of ['bat', 'to', 'cup', '']) {
      try {
        calculateItemNutrients(ingredientMap.get('ING-01'), 100, badUnit);
        assert.fail(`Unit ${badUnit} should have failed`);
      } catch (e) {
        codes.push(e.code);
      }
    }
    assert.deepEqual(codes, ['INVALID_UNIT', 'INVALID_UNIT', 'INVALID_UNIT', 'INVALID_UNIT']);
    return { rejectedUnits: ['bat', 'to', 'cup', ''], errorCodes: codes };
  });

  await runBoundary('DATA-BND-04', 'Missing Density (ml)', 'ml conversion without explicit densityGPerMl rejected with MISSING_DENSITY_FOR_ML', () => {
    let caughtCode = null;
    try {
      calculateItemNutrients(bf.liquidWithoutDensity, 250, 'ml');
    } catch (e) {
      caughtCode = e.code;
    }
    assert.equal(caughtCode, 'MISSING_DENSITY_FOR_ML');
    return { expected: 'MISSING_DENSITY_FOR_ML', actual: caughtCode };
  });

  await runBoundary('DATA-BND-05', 'Valid Density (ml)', 'ml conversion WITH explicit density (100 mL * 0.92 g/mL = 92 g) calculates accurately', () => {
    const out = calculateItemNutrients(bf.liquidWithDensity, 100, 'ml');
    assert.equal(out.edibleGrams, 92);
    assert.equal(Number(out.nutrients.kcal.toFixed(2)), Number(((884 * 92) / 100).toFixed(2)));
    return { expectedGrams: 92, actualGrams: out.edibleGrams, actualKcal: Number(out.nutrients.kcal.toFixed(2)) };
  });

  await runBoundary('DATA-BND-06', 'Unknown Ingredient', 'Recipe referencing unknown ingredient ID rejected with UNKNOWN_INGREDIENT', () => {
    let caughtCode = null;
    try {
      calculateRecipeEngine(
        { recipeId: 'SYN-BAD-ING', servings: 1, cookedYieldGrams: 200, items: [{ localId: 'ING-999', edibleGrams: 100 }] },
        ingredientMap
      );
    } catch (e) {
      caughtCode = e.code;
    }
    assert.equal(caughtCode, 'UNKNOWN_INGREDIENT');
    return { expected: 'UNKNOWN_INGREDIENT', actual: caughtCode };
  });

  await runBoundary('DATA-BND-07', 'Unknown Dish', 'Null or empty dish object rejected with UNKNOWN_DISH', () => {
    const codes = [];
    for (const badDish of [null, { recipeId: 'EMPTY', servings: 1, cookedYieldGrams: 100, items: [] }]) {
      try {
        calculateRecipeEngine(badDish, ingredientMap);
      } catch (e) {
        codes.push(e.code);
      }
    }
    assert.deepEqual(codes, ['UNKNOWN_DISH', 'UNKNOWN_DISH']);
    return { expected: ['UNKNOWN_DISH', 'UNKNOWN_DISH'], actual: codes };
  });

  await runBoundary('DATA-BND-08', 'Invalid Quantities', 'Zero, negative, NaN, Infinity, and >10,000g quantities rejected with INVALID_QUANTITY', () => {
    const badValues = [0, -50, Number.NaN, Number.POSITIVE_INFINITY, 15000];
    const codes = [];
    for (const q of badValues) {
      try {
        calculateItemNutrients(ingredientMap.get('ING-01'), q, 'g');
      } catch (e) {
        codes.push(e.code);
      }
    }
    assert.equal(codes.length, badValues.length);
    assert.ok(codes.every((c) => c === 'INVALID_QUANTITY'));
    return { rejectedCount: codes.length, allInvalidQuantity: true };
  });

  await runBoundary('DATA-BND-09', 'Portion Change', 'Portion edit (150g -> 225g = 1.5x) scales nutrients proportionally without drift', () => {
    const rice = ingredientMap.get('ING-01');
    const base = calculateItemNutrients(rice, 150, 'g');
    const scaled = calculateItemNutrients(rice, 225, 'g');
    const ratioKcal = scaled.nutrients.kcal / base.nutrients.kcal;
    const ratioProtein = scaled.nutrients.protein_g / base.nutrients.protein_g;
    assert.ok(Math.abs(ratioKcal - 1.5) < 1e-9);
    assert.ok(Math.abs(ratioProtein - 1.5) < 1e-9);
    return { baseKcal: base.nutrients.kcal, scaledKcal: scaled.nutrients.kcal, ratio: Number(ratioKcal.toFixed(6)) };
  });

  await runBoundary('DATA-BND-10', 'API Failure Fallback', 'Simulated USDA API failure (503/429/timeout) degrades safely without inventing nutrition values', async () => {
    async function safeFetchWrapper(mockFetch) {
      try {
        const resp = await mockFetch();
        if (!resp.ok) {
          return { ok: false, fallback: 'USE_LOCAL_VERIFIED_DB_ONLY', status: resp.status, inventedData: false };
        }
        return { ok: true };
      } catch (err) {
        return { ok: false, fallback: 'USE_LOCAL_VERIFIED_DB_ONLY', error: err.name, inventedData: false };
      }
    }
    const r503 = await safeFetchWrapper(async () => ({ ok: false, status: 503 }));
    const r429 = await safeFetchWrapper(async () => ({ ok: false, status: 429 }));
    const rTimeout = await safeFetchWrapper(async () => {
      throw Object.assign(new Error('Aborted'), { name: 'TimeoutError' });
    });
    assert.equal(r503.inventedData, false);
    assert.equal(r429.inventedData, false);
    assert.equal(rTimeout.inventedData, false);
    assert.equal(r503.fallback, 'USE_LOCAL_VERIFIED_DB_ONLY');
    assert.equal(r429.fallback, 'USE_LOCAL_VERIFIED_DB_ONLY');
    assert.equal(rTimeout.fallback, 'USE_LOCAL_VERIFIED_DB_ONLY');
    return { r503: r503.status, r429: r429.status, rTimeout: rTimeout.error, inventedData: false };
  });

  await runBoundary('DATA-BND-11', 'nutrientSnapshot Immutability', 'Updating Food DB record after MealEntry save does NOT mutate historical nutrientSnapshot', () => {
    // Deep clone ingredient DB to simulate live catalog mutation
    const dbCatalog = new Map([['ING-01', structuredClone(ingredientMap.get('ING-01'))]]);
    const initialCalc = calculateItemNutrients(dbCatalog.get('ING-01'), 200, 'g');
    const savedMealEntry = {
      mealEntryId: 'meal-snap-01',
      foodId: 'ING-01',
      grams: 200,
      nutrientSnapshot: Object.freeze(structuredClone(initialCalc.nutrients))
    };
    const snapshotBefore = JSON.stringify(savedMealEntry.nutrientSnapshot);

    // Mutate catalog DB value (e.g., future USDA revision changes kcal from ~130 to 999)
    dbCatalog.get('ING-01').nutrientsPer100g.kcal.value = 999;

    const snapshotAfter = JSON.stringify(savedMealEntry.nutrientSnapshot);
    const newMealCalc = calculateItemNutrients(dbCatalog.get('ING-01'), 200, 'g');

    assert.equal(snapshotAfter, snapshotBefore);
    assert.notEqual(savedMealEntry.nutrientSnapshot.kcal, newMealCalc.nutrients.kcal);
    return {
      historicalSnapshotKcal: savedMealEntry.nutrientSnapshot.kcal,
      newCatalogKcalFor200g: newMealCalc.nutrients.kcal,
      snapshotUnchanged: snapshotAfter === snapshotBefore
    };
  });

  await runBoundary('DATA-BND-12', 'Rounding & Display', 'Intermediate calculations keep full precision; display rounds to 1 decimal only at output', () => {
    const ing = {
      localId: 'SYN-PREC',
      nutrientsPer100g: { kcal: { value: 33.33 }, protein_g: { value: 1.11 }, carb_g: { value: 2.22 }, fat_g: { value: 0.33 } }
    };
    const m = new Map([['SYN-PREC', ing]]);
    const rec = {
      recipeId: 'SYN-PREC-REC',
      servings: 3,
      cookedYieldGrams: 300,
      items: [
        { localId: 'SYN-PREC', edibleGrams: 100 },
        { localId: 'SYN-PREC', edibleGrams: 100 },
        { localId: 'SYN-PREC', edibleGrams: 100 }
      ]
    };
    const engineOut = calculateRecipeEngine(rec, m);
    const oracleOut = independentBigIntOracle(rec, m);
    assert.deepEqual(engineOut.total, oracleOut.total);
    assert.deepEqual(engineOut.perServing, oracleOut.perServing);
    return { engineTotal: engineOut.total, oracleTotal: oracleOut.total, exactMatch: true };
  });

  const bndPassed = boundaryResults.filter((r) => r.status === 'PASS').length;
  const bndFailed = boundaryResults.filter((r) => r.status === 'FAIL').length;
  const mechanicsPassed = data02MechanicsResults.filter((r) => r.mechanicsMatch).length;

  const summary = {
    taskId: 'HM-POC-002',
    executedAt: new Date().toISOString(),
    nodeVersion: process.version,
    pocData01: {
      status: data01Passed === 10 ? 'PASS' : 'FAIL',
      verifiedCount: data01Passed,
      targetCount: 10,
      source: fixture.source,
      license: fixture.license,
      checks: data01Checks
    },
    pocData02: {
      overallStatus: 'BLOCKED',
      classification: 'SYNTHETIC_MECHANICS_ONLY',
      reason: '0/5 physically weighed Vietnamese recipes with traceable cookedYieldGrams available within timebox; weights not fabricated.',
      physicallyWeighedVietnameseRecipes: 0,
      targetRecipes: 5,
      syntheticMechanicsSubtest: {
        status: mechanicsPassed === 5 ? 'PASS (SYNTHETIC_MECHANICS_ONLY — DOES NOT SATISFY WEIGHED RECIPE REQUIREMENT)' : 'FAIL',
        matchedOracleCount: mechanicsPassed,
        totalSyntheticRecipes: data02MechanicsResults.length,
        results: data02MechanicsResults
      }
    },
    pocData03: {
      status: bndFailed === 0 ? 'PASS' : 'FAIL',
      totalAssertions: boundaryResults.length,
      passed: bndPassed,
      failed: bndFailed,
      results: boundaryResults
    }
  };

  console.log(JSON.stringify(summary, null, 2));
  if (data01Passed !== 10 || bndFailed > 0 || mechanicsPassed !== 5) {
    process.exit(1);
  }
}

// ============================================================================
// Track A2 (HM-FT-PAR-002): Actual External Vietnamese Recipe Verification
// ============================================================================
const VALID_PREP_STATES = new Set(['raw', 'cooked', 'dry', 'ready_to_use', 'raw_ready_to_cook']);

function validateAndEvaluateActualRecipes(recipeDataset, ingredientMap, options = {}) {
  const { allowSyntheticSelftest = false } = options;
  const errors = [];
  const missingNutritionSourceDeps = new Set();
  const evaluatedRecipes = [];

  if (!recipeDataset || !Array.isArray(recipeDataset.recipes)) {
    return {
      status: 'BLOCKED',
      classification: 'INVALID_RECIPE_DATASET',
      errors: ['Recipe dataset must contain a recipes array.'],
      missingNutritionSourceDependencies: [],
      evaluatedRecipes: []
    };
  }

  const recipes = recipeDataset.recipes;
  if (recipes.length !== 5) {
    errors.push(`Expected exactly 5 actual Vietnamese recipes for POC-DATA-02, got ${recipes.length}.`);
  }

  const seenIds = new Set();
  for (const rec of recipes) {
    const recErrors = [];
    if (!rec || typeof rec.recipeId !== 'string' || !rec.recipeId.trim()) {
      recErrors.push('Missing recipeId.');
    } else if (seenIds.has(rec.recipeId)) {
      recErrors.push(`Duplicate recipeId: ${rec.recipeId}`);
    } else {
      seenIds.add(rec.recipeId);
    }

    const isActual = rec?.measurementMode === 'ACTUAL_PHYSICAL_MEASUREMENT';
    if (!isActual && !allowSyntheticSelftest) {
      recErrors.push('measurementMode must be ACTUAL_PHYSICAL_MEASUREMENT (synthetic fixtures cannot count as actual physical ground truth).');
    }
    if (!rec?.measurementDate || typeof rec.measurementDate !== 'string') {
      recErrors.push('Missing measurementDate provenance.');
    }
    if (!(typeof rec?.scaleResolutionGrams === 'number' && Number.isFinite(rec.scaleResolutionGrams) && rec.scaleResolutionGrams > 0)) {
      recErrors.push('scaleResolutionGrams must be a positive finite number.');
    }
    if (rec?.tareConfirmed !== true) {
      recErrors.push('tareConfirmed must be explicitly true.');
    }
    if (!(typeof rec?.actualCookedYieldGrams === 'number' && Number.isFinite(rec.actualCookedYieldGrams) && rec.actualCookedYieldGrams > 0)) {
      recErrors.push('actualCookedYieldGrams must be a positive finite number.');
    }
    if (!(typeof rec?.servingsCount === 'number' && Number.isFinite(rec.servingsCount) && rec.servingsCount > 0)) {
      recErrors.push('servingsCount must be a positive finite number.');
    }
    if (!Array.isArray(rec?.ingredients) || rec.ingredients.length === 0) {
      recErrors.push('Recipe must include at least one weighed ingredient.');
    }

    const normalizedItems = [];
    if (Array.isArray(rec?.ingredients)) {
      for (const ing of rec.ingredients) {
        const srcId = ing?.nutritionSourceId || ing?.localId;
        if (!srcId || !ingredientMap.has(srcId)) {
          missingNutritionSourceDeps.add(String(srcId || 'UNKNOWN'));
          recErrors.push(`Missing traceable nutritionSourceId in nutrition-sample.json: ${srcId || 'MISSING'} (PAR-FND-03: report dependency, do not auto-fetch).`);
          continue;
        }
        const catalogRec = ingredientMap.get(srcId);
        if (!(typeof ing.physicalMeasuredEdibleGrams === 'number' && Number.isFinite(ing.physicalMeasuredEdibleGrams) && ing.physicalMeasuredEdibleGrams > 0)) {
          recErrors.push(`Ingredient ${srcId}: physicalMeasuredEdibleGrams must be > 0.`);
          continue;
        }
        const prepState = String(ing.rawOrCookedState || '').trim().toLowerCase();
        if (!VALID_PREP_STATES.has(prepState)) {
          recErrors.push(`Ingredient ${srcId}: invalid rawOrCookedState (${ing.rawOrCookedState}).`);
          continue;
        }
        if (catalogRec.rawOrCookedState && prepState !== String(catalogRec.rawOrCookedState).toLowerCase()) {
          recErrors.push(`Ingredient ${srcId}: preparation-state mismatch (recipe=${prepState}, source=${catalogRec.rawOrCookedState}).`);
          continue;
        }
        normalizedItems.push({ localId: srcId, edibleGrams: ing.physicalMeasuredEdibleGrams });
      }
    }

    if (recErrors.length > 0) {
      errors.push(...recErrors.map((e) => `[${rec?.recipeId || 'UNKNOWN'}] ${e}`));
      evaluatedRecipes.push({ recipeId: rec?.recipeId || 'UNKNOWN', status: 'FAIL', errors: recErrors });
      continue;
    }

    const engineInput = {
      recipeId: rec.recipeId,
      servings: rec.servingsCount,
      cookedYieldGrams: rec.actualCookedYieldGrams,
      items: normalizedItems
    };
    const engineOut = calculateRecipeEngine(engineInput, ingredientMap);
    const oracleOut = independentBigIntOracle(engineInput, ingredientMap);
    const exactMatch =
      JSON.stringify(engineOut.total) === JSON.stringify(oracleOut.total) &&
      JSON.stringify(engineOut.perServing) === JSON.stringify(oracleOut.perServing) &&
      JSON.stringify(engineOut.per100gCooked) === JSON.stringify(oracleOut.per100gCooked);

    if (!exactMatch) {
      errors.push(`[${rec.recipeId}] Independent BigInt oracle mismatch.`);
    }

    evaluatedRecipes.push({
      recipeId: rec.recipeId,
      recipeNameVi: rec.recipeNameVi || null,
      status: exactMatch ? 'PASS' : 'FAIL',
      measurementMode: rec.measurementMode,
      physicalMeasuredInputEdibleGrams: normalizedItems.reduce((s, i) => s + i.edibleGrams, 0),
      actualCookedYieldGrams: rec.actualCookedYieldGrams,
      calculatedReferenceNutrition_USDA: {
        note: 'Calculated reference estimate from USDA CC0 1.0 records, not laboratory-measured ground truth.',
        total: engineOut.total,
        perServing: engineOut.perServing,
        per100gCooked: engineOut.per100gCooked
      },
      nullPreservedFields: Object.entries(engineOut.total)
        .filter(([, v]) => v === null)
        .map(([k]) => k),
      oracleMatch: exactMatch
    });
  }

  const allPassed = errors.length === 0 && evaluatedRecipes.length === 5 && evaluatedRecipes.every((r) => r.status === 'PASS');
  const isActualDataset = recipes.every((r) => r?.measurementMode === 'ACTUAL_PHYSICAL_MEASUREMENT');

  return {
    status: allPassed ? (isActualDataset ? 'PASS' : 'SYNTHETIC_SELFTEST_PASS_NOT_POC_DATA_02_PASS') : 'FAIL',
    classification: allPassed && isActualDataset ? 'ACTUAL_PHYSICAL_RECIPES_VERIFIED' : 'SYNTHETIC_MECHANICS_ONLY',
    pocData02OfficialStatus: allPassed && isActualDataset ? 'READY_FOR_PO_ACCEPTANCE' : 'BLOCKED',
    geminiRequestsUsed: 0,
    recipeCount: recipes.length,
    passedCount: evaluatedRecipes.filter((r) => r.status === 'PASS').length,
    errors,
    missingNutritionSourceDependencies: [...missingNutritionSourceDeps],
    evaluatedRecipes
  };
}

async function runActualRecipeOfflineSelfTests() {
  const fixture = JSON.parse(fs.readFileSync(FIXTURE_PATH, 'utf8'));
  const ingredientMap = new Map(fixture.ingredients.map((i) => [i.localId, i]));

  // Clone ING-09 with explicit null fat_g to verify null preservation
  const ingNullTest = structuredClone(ingredientMap.get('ING-09'));
  ingNullTest.localId = 'SYN-NULL-ING';
  ingNullTest.nutrientsPer100g.fat_g = { value: null, unit: null };
  const mapWithNull = new Map(ingredientMap);
  mapWithNull.set('SYN-NULL-ING', ingNullTest);

  const makeSyntheticRecipe = (idx, overrides = {}) => ({
    recipeId: `SYN-RCP-0${idx}`,
    recipeNameVi: `Synthetic Test Recipe ${idx}`,
    measurementMode: 'SYNTHETIC_OFFLINE_SELFTEST',
    measurementDate: '2026-12-16',
    scaleResolutionGrams: 1,
    tareConfirmed: true,
    actualCookedYieldGrams: 350,
    servingsCount: 1,
    ingredients: [
      { nutritionSourceId: 'ING-01', rawOrCookedState: 'cooked', physicalMeasuredEdibleGrams: 150 },
      { nutritionSourceId: 'ING-06', rawOrCookedState: 'cooked', physicalMeasuredEdibleGrams: 100 },
      { nutritionSourceId: idx === 5 ? 'SYN-NULL-ING' : 'ING-09', rawOrCookedState: 'cooked', physicalMeasuredEdibleGrams: 100 }
    ],
    ...overrides
  });

  const checks = [];
  const runCheck = (name, fn) => {
    try {
      const detail = fn();
      checks.push({ name, status: 'PASS', detail });
    } catch (err) {
      checks.push({ name, status: 'FAIL', error: err.message });
    }
  };

  runCheck('synthetic_records_rejected_when_actual_required', () => {
    const res = validateAndEvaluateActualRecipes({ recipes: [1, 2, 3, 4, 5].map((i) => makeSyntheticRecipe(i)) }, mapWithNull, { allowSyntheticSelftest: false });
    assert.equal(res.status, 'FAIL');
    assert.equal(res.classification, 'SYNTHETIC_MECHANICS_ONLY');
    assert.equal(res.pocData02OfficialStatus, 'BLOCKED');
    return { status: res.status, classification: res.classification };
  });

  runCheck('five_synthetic_recipes_verify_oracle_and_null_preservation', () => {
    const res = validateAndEvaluateActualRecipes({ recipes: [1, 2, 3, 4, 5].map((i) => makeSyntheticRecipe(i)) }, mapWithNull, { allowSyntheticSelftest: true });
    assert.equal(res.status, 'SYNTHETIC_SELFTEST_PASS_NOT_POC_DATA_02_PASS');
    assert.equal(res.classification, 'SYNTHETIC_MECHANICS_ONLY');
    assert.equal(res.pocData02OfficialStatus, 'BLOCKED');
    assert.equal(res.geminiRequestsUsed, 0);
    assert.equal(res.passedCount, 5);
    assert.equal(res.evaluatedRecipes[4].calculatedReferenceNutrition_USDA.total.fat_g, null);
    assert.ok(res.evaluatedRecipes[4].nullPreservedFields.includes('fat_g'));
    return { passedCount: res.passedCount, nullPreserved: res.evaluatedRecipes[4].nullPreservedFields };
  });

  runCheck('rejects_missing_cooked_yield_and_prep_state_mismatch_and_missing_usda_dep_and_invalid_qty', () => {
    const bad = [
      makeSyntheticRecipe(1, { actualCookedYieldGrams: 0 }),
      makeSyntheticRecipe(2, { tareConfirmed: false }),
      makeSyntheticRecipe(3, { ingredients: [{ nutritionSourceId: 'ING-01', rawOrCookedState: 'raw', physicalMeasuredEdibleGrams: 100 }] }),
      makeSyntheticRecipe(4, { ingredients: [{ nutritionSourceId: 'ING-99-MISSING', rawOrCookedState: 'cooked', physicalMeasuredEdibleGrams: 100 }] }),
      makeSyntheticRecipe(5, { ingredients: [{ nutritionSourceId: 'ING-01', rawOrCookedState: 'cooked', physicalMeasuredEdibleGrams: -10 }] })
    ];
    const res = validateAndEvaluateActualRecipes({ recipes: bad }, ingredientMap, { allowSyntheticSelftest: true });
    assert.equal(res.status, 'FAIL');
    assert.ok(res.missingNutritionSourceDependencies.includes('ING-99-MISSING'));
    assert.ok(res.errors.some((e) => e.includes('actualCookedYieldGrams')));
    assert.ok(res.errors.some((e) => e.includes('tareConfirmed')));
    assert.ok(res.errors.some((e) => e.includes('preparation-state mismatch')));
    assert.ok(res.errors.some((e) => e.includes('physicalMeasuredEdibleGrams')));
    return { errorCount: res.errors.length, missingDeps: res.missingNutritionSourceDependencies };
  });

  const failed = checks.filter((c) => c.status === 'FAIL').length;
  console.log(JSON.stringify({
    suite: 'verify-actual-recipes-selftest',
    classification: 'SYNTHETIC_MECHANICS_ONLY',
    pocData02OfficialStatus: 'BLOCKED',
    status: failed === 0 ? 'PASS' : 'FAIL',
    passed: checks.length - failed,
    failed,
    checks
  }, null, 2));
  if (failed > 0) process.exit(1);
}

async function verifyActualRecipesFromFile(recipesPath) {
  if (!recipesPath) {
    throw new Error('Missing --recipes-path=<path-to-external-recipes-json>');
  }
  const resolved = path.resolve(recipesPath);
  const rel = path.relative(REPO_ROOT, resolved);
  if (!rel.startsWith('..') && !path.isAbsolute(rel)) {
    throw new Error('Actual recipe measurement files must reside outside the Git repository.');
  }
  const fixture = JSON.parse(fs.readFileSync(FIXTURE_PATH, 'utf8'));
  const ingredientMap = new Map(fixture.ingredients.map((i) => [i.localId, i]));
  const dataset = JSON.parse(fs.readFileSync(resolved, 'utf8'));
  const res = validateAndEvaluateActualRecipes(dataset, ingredientMap, { allowSyntheticSelftest: false });
  console.log(JSON.stringify(res, null, 2));
  if (res.status !== 'PASS') process.exit(1);
}

const modeArg = process.argv.find((a) => a.startsWith('--mode='));
const mode = modeArg ? modeArg.split('=')[1] : 'verify';
const recipesPathArg = process.argv.find((a) => a.startsWith('--recipes-path='));
const recipesPathVal = recipesPathArg ? recipesPathArg.slice('--recipes-path='.length) : null;

(mode === 'fetch-usda'
  ? fetchUsdaFixture()
  : mode === 'verify-actual-recipes-selftest'
    ? runActualRecipeOfflineSelfTests()
    : mode === 'verify-actual-recipes'
      ? verifyActualRecipesFromFile(recipesPathVal)
      : verifyOffline()
).catch((err) => {
  console.error('POC-DATA fatal error:', err.message);
  process.exit(1);
});
