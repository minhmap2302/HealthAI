package vn.healthmate.api.auth;

import java.util.Map;
import org.springframework.http.HttpStatus;

public class AuthException extends RuntimeException {

    private final HttpStatus status;
    private final String errorCode;
    private final String messageVi;
    private final Map<String, String> fieldErrors;

    public AuthException(HttpStatus status, String errorCode, String messageVi) {
        this(status, errorCode, messageVi, Map.of());
    }

    public AuthException(HttpStatus status, String errorCode, String messageVi, Map<String, String> fieldErrors) {
        super(errorCode);
        this.status = status;
        this.errorCode = errorCode;
        this.messageVi = messageVi;
        this.fieldErrors = fieldErrors == null ? Map.of() : Map.copyOf(fieldErrors);
    }

    public HttpStatus getStatus() { return status; }
    public String getErrorCode() { return errorCode; }
    public String getMessageVi() { return messageVi; }
    public Map<String, String> getFieldErrors() { return fieldErrors; }
}
