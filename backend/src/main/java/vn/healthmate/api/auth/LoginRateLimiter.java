package vn.healthmate.api.auth;

import java.time.Clock;
import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.stereotype.Component;

@Component
public class LoginRateLimiter {

    private static final int MAX_TRACKED_KEYS = 10_000;

    private final ConcurrentHashMap<String, Deque<Instant>> attemptsByKey = new ConcurrentHashMap<>();
    private final AuthProperties properties;
    private final Clock clock;

    public LoginRateLimiter(AuthProperties properties, Clock clock) {
        this.properties = properties;
        this.clock = clock;
    }

    public boolean isBlocked(String key) {
        Deque<Instant> q = attemptsByKey.get(key);
        if (q == null) {
            return false;
        }
        Instant cutoff = clock.instant().minusSeconds(properties.getRateLimit().getWindowSeconds());
        synchronized (q) {
            prune(q, cutoff);
            if (q.isEmpty()) {
                attemptsByKey.remove(key, q);
                return false;
            }
            return q.size() >= properties.getRateLimit().getMaxFailedAttempts();
        }
    }

    public void recordFailure(String key) {
        Instant now = clock.instant();
        Instant cutoff = now.minusSeconds(properties.getRateLimit().getWindowSeconds());
        if (attemptsByKey.size() >= MAX_TRACKED_KEYS) {
            evictExpired(cutoff);
        }
        if (attemptsByKey.size() >= MAX_TRACKED_KEYS && !attemptsByKey.containsKey(key)) {
            return;
        }
        Deque<Instant> q = attemptsByKey.computeIfAbsent(key, k -> new ArrayDeque<>());
        synchronized (q) {
            prune(q, cutoff);
            q.addLast(now);
        }
    }

    public void recordSuccess(String key) {
        attemptsByKey.remove(key);
    }

    public void clearAll() {
        attemptsByKey.clear();
    }

    int trackedKeyCount() {
        return attemptsByKey.size();
    }

    private void evictExpired(Instant cutoff) {
        for (var entry : attemptsByKey.entrySet()) {
            Deque<Instant> q = entry.getValue();
            synchronized (q) {
                prune(q, cutoff);
                if (q.isEmpty()) {
                    attemptsByKey.remove(entry.getKey(), q);
                }
            }
        }
    }

    private void prune(Deque<Instant> q, Instant cutoff) {
        while (!q.isEmpty() && q.peekFirst().isBefore(cutoff)) {
            q.removeFirst();
        }
    }
}
