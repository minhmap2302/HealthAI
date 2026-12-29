package vn.healthmate.api.auth;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.net.URI;
import java.time.Duration;
import java.util.Arrays;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.healthmate.api.auth.AuthDtos.AuthResponse;
import vn.healthmate.api.auth.AuthDtos.LoginRequest;
import vn.healthmate.api.auth.AuthDtos.RegisterRequest;
import vn.healthmate.api.auth.AuthDtos.UserSummary;
import vn.healthmate.api.auth.AuthService.AuthSessionResult;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthService authService;
    private final AuthProperties authProperties;
    private final Set<String> allowedOrigins;

    public AuthController(
        AuthService authService,
        AuthProperties authProperties,
        @Value("${healthmate.cors.allowed-origins:http://127.0.0.1:5173,http://localhost:5173,http://127.0.0.1:15174,http://localhost:15174}") String allowedOriginsRaw
    ) {
        this.authService = authService;
        this.authProperties = authProperties;
        this.allowedOrigins = Arrays.stream(allowedOriginsRaw.split(","))
            .map(String::trim)
            .filter(s -> !s.isEmpty())
            .collect(Collectors.toUnmodifiableSet());
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
        @Valid @RequestBody RegisterRequest request,
        HttpServletResponse httpResponse
    ) {
        AuthSessionResult result = authService.register(request);
        setRefreshCookie(httpResponse, result.refreshTokenRaw());
        return ResponseEntity.status(HttpStatus.CREATED).body(result.response());
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
        @Valid @RequestBody LoginRequest request,
        HttpServletRequest httpRequest,
        HttpServletResponse httpResponse
    ) {
        AuthSessionResult result = authService.login(request, httpRequest.getRemoteAddr());
        setRefreshCookie(httpResponse, result.refreshTokenRaw());
        return ResponseEntity.ok(result.response());
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(
        HttpServletRequest httpRequest,
        HttpServletResponse httpResponse
    ) {
        validateCookieRequestOrigin(httpRequest);
        String rawRefresh = extractRefreshCookie(httpRequest);
        String requestId = UUID.randomUUID().toString();
        try {
            AuthSessionResult result = authService.refresh(rawRefresh, requestId);
            setRefreshCookie(httpResponse, result.refreshTokenRaw());
            return ResponseEntity.ok(result.response());
        } catch (AuthException ex) {
            clearRefreshCookie(httpResponse);
            throw ex;
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(
        HttpServletRequest httpRequest,
        HttpServletResponse httpResponse
    ) {
        validateCookieRequestOrigin(httpRequest);
        String rawRefresh = extractRefreshCookie(httpRequest);
        authService.logout(rawRefresh, UUID.randomUUID().toString());
        clearRefreshCookie(httpResponse);
        return ResponseEntity.noContent().build();
    }

    private void validateCookieRequestOrigin(HttpServletRequest request) {
        String origin = request.getHeader(HttpHeaders.ORIGIN);
        if (origin != null && !origin.isBlank()) {
            if (!allowedOrigins.contains(origin.trim())) {
                throw new AuthException(
                    HttpStatus.FORBIDDEN,
                    "CSRF_ORIGIN_MISMATCH",
                    "Yêu cầu từ nguồn gốc không được phép."
                );
            }
            return;
        }
        String referer = request.getHeader(HttpHeaders.REFERER);
        if (referer != null && !referer.isBlank()) {
            try {
                URI uri = URI.create(referer.trim());
                String derived = uri.getScheme() + "://" + uri.getHost() + (uri.getPort() > 0 ? ":" + uri.getPort() : "");
                if (!allowedOrigins.contains(derived)) {
                    throw new AuthException(
                        HttpStatus.FORBIDDEN,
                        "CSRF_ORIGIN_MISMATCH",
                        "Yêu cầu từ nguồn gốc không được phép."
                    );
                }
            } catch (IllegalArgumentException ex) {
                throw new AuthException(
                    HttpStatus.FORBIDDEN,
                    "CSRF_ORIGIN_MISMATCH",
                    "Yêu cầu từ nguồn gốc không hợp lệ."
                );
            }
        }
    }

    @GetMapping("/me")
    public ResponseEntity<UserSummary> me(@AuthenticationPrincipal CurrentUserPrincipal principal) {
        if (principal == null) {
            throw new AuthException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED", "Yêu cầu xác thực để truy cập tài nguyên này.");
        }
        return ResponseEntity.ok(authService.getCurrentUser(principal));
    }

    private String extractRefreshCookie(HttpServletRequest request) {
        Cookie[] cookies = request.getCookies();
        if (cookies == null) {
            return null;
        }
        String cookieName = authProperties.getCookie().getName();
        for (Cookie cookie : cookies) {
            if (cookieName.equals(cookie.getName())) {
                return cookie.getValue();
            }
        }
        return null;
    }

    private void setRefreshCookie(HttpServletResponse response, String rawToken) {
        AuthProperties.Cookie c = authProperties.getCookie();
        ResponseCookie cookie = ResponseCookie.from(c.getName(), rawToken)
            .httpOnly(true)
            .secure(c.isSecure())
            .sameSite(c.getSameSite())
            .path(c.getPath())
            .maxAge(Duration.ofDays(authProperties.getJwt().getRefreshTtlDays()))
            .build();
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
    }

    private void clearRefreshCookie(HttpServletResponse response) {
        AuthProperties.Cookie c = authProperties.getCookie();
        ResponseCookie cookie = ResponseCookie.from(c.getName(), "")
            .httpOnly(true)
            .secure(c.isSecure())
            .sameSite(c.getSameSite())
            .path(c.getPath())
            .maxAge(Duration.ZERO)
            .build();
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
    }
}
