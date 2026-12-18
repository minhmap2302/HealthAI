package vn.healthmate.api.auth;

public record CurrentUserPrincipal(
    Long userId,
    String email,
    String role
) {}
