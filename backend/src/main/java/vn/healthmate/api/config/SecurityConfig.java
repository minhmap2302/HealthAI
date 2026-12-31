package vn.healthmate.api.config;

import tools.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.net.URI;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ProblemDetail;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import vn.healthmate.api.auth.JwtAuthenticationFilter;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private final ObjectMapper objectMapper;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Value("${healthmate.cors.allowed-origins:http://127.0.0.1:5173,http://localhost:5173,http://127.0.0.1:15174,http://localhost:15174,http://127.0.0.1:15175,http://localhost:15175,http://127.0.0.1:15177,http://localhost:15177}")
    private String allowedOriginsRaw;

    public SecurityConfig(ObjectMapper objectMapper, JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.objectMapper = objectMapper;
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(Customizer.withDefaults())
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .httpBasic(AbstractHttpConfigurer::disable)
            .formLogin(AbstractHttpConfigurer::disable)
            .exceptionHandling(eh -> eh
                .authenticationEntryPoint((req, res, ex) -> writeProblem(
                    res,
                    HttpStatus.UNAUTHORIZED,
                    "https://healthmate.vn/errors/unauthorized",
                    "Unauthorized",
                    "UNAUTHORIZED",
                    "Yêu cầu xác thực để truy cập tài nguyên này.",
                    req.getRequestURI()
                ))
                .accessDeniedHandler((req, res, ex) -> writeProblem(
                    res,
                    HttpStatus.FORBIDDEN,
                    "https://healthmate.vn/errors/forbidden",
                    "Forbidden",
                    "FORBIDDEN",
                    "Bạn không có quyền truy cập tài nguyên này.",
                    req.getRequestURI()
                ))
            )
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.GET, "/api/v1/health", "/actuator/health", "/actuator/health/**", "/api/v1/referrals/validate").permitAll()
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/v1/auth/register",
                    "/api/v1/auth/login",
                    "/api/v1/auth/refresh",
                    "/api/v1/auth/logout",
                    "/api/v1/auth/activate-invite",
                    "/api/v1/coach-applications"
                ).permitAll()
                .requestMatchers("/api/v1/ai/assistant/**").denyAll()
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                .requestMatchers("/api/v1/coach/**").hasRole("COACH")
                .requestMatchers(
                    "/api/v1/profile", "/api/v1/profile/**",
                    "/api/v1/diary/**",
                    "/api/v1/dashboard/**",
                    "/api/v1/targets/**",
                    "/api/v1/assignments/**",
                    "/api/v1/privacy/consents", "/api/v1/privacy/consents/**",
                    "/api/v1/referrals/redeem",
                    "/api/v1/coach-applications/upgrade",
                    "/api/v1/ai/food-scans", "/api/v1/ai/food-scans/**",
                    "/api/v1/nutrition/**"
                ).hasRole("CLIENT")
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    private void writeProblem(
        HttpServletResponse response,
        HttpStatus status,
        String typeUri,
        String title,
        String errorCode,
        String messageVi,
        String instancePath
    ) throws IOException {
        ProblemDetail pd = ProblemDetail.forStatus(status);
        pd.setType(URI.create(typeUri));
        pd.setTitle(title);
        pd.setInstance(URI.create(instancePath));
        pd.setProperty("errorCode", errorCode);
        pd.setProperty("requestId", UUID.randomUUID().toString());
        pd.setProperty("messageVi", messageVi);
        pd.setProperty("manualFallbackAvailable", true);
        response.setStatus(status.value());
        response.setContentType(MediaType.APPLICATION_PROBLEM_JSON_VALUE);
        response.setCharacterEncoding("UTF-8");
        objectMapper.writeValue(response.getWriter(), pd);
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration cfg = new CorsConfiguration();
        List<String> origins = Arrays.stream(allowedOriginsRaw.split(","))
            .map(String::trim)
            .filter(s -> !s.isEmpty())
            .toList();
        cfg.setAllowedOrigins(origins);
        cfg.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        cfg.setAllowedHeaders(List.of("Authorization", "Content-Type", "Idempotency-Key"));
        cfg.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", cfg);
        return source;
    }
}
