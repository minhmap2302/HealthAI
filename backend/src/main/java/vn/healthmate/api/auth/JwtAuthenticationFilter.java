package vn.healthmate.api.auth;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final String BEARER_PREFIX = "Bearer ";

    private final JwtTokenService jwtTokenService;
    private final UserRepository userRepository;

    public JwtAuthenticationFilter(JwtTokenService jwtTokenService, UserRepository userRepository) {
        this.jwtTokenService = jwtTokenService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
        HttpServletRequest request,
        HttpServletResponse response,
        FilterChain filterChain
    ) throws ServletException, IOException {
        String header = request.getHeader(HttpHeaders.AUTHORIZATION);
        if (header != null && header.startsWith(BEARER_PREFIX)) {
            String rawToken = header.substring(BEARER_PREFIX.length()).trim();
            jwtTokenService.verifyAccessToken(rawToken).ifPresent(tokenPrincipal ->
                userRepository.findById(tokenPrincipal.userId())
                    .filter(user -> user.getAccountStatus() == AccountStatus.ACTIVE)
                    .filter(user -> user.getRole().name().equals(tokenPrincipal.role()))
                    .ifPresent(activeUser -> {
                        String liveRole = activeUser.getRole().name();
                        CurrentUserPrincipal livePrincipal = new CurrentUserPrincipal(
                            activeUser.getId(),
                            activeUser.getEmail(),
                            liveRole
                        );
                        var authorities = List.of(new SimpleGrantedAuthority("ROLE_" + liveRole));
                        var auth = new UsernamePasswordAuthenticationToken(livePrincipal, null, authorities);
                        SecurityContextHolder.getContext().setAuthentication(auth);
                    })
            );
        }
        filterChain.doFilter(request, response);
    }
}
