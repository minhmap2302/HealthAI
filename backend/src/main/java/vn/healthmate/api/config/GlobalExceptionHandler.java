package vn.healthmate.api.config;

import java.net.URI;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import vn.healthmate.api.auth.AuthException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(AuthException.class)
    public ProblemDetail handleAuth(AuthException ex) {
        ProblemDetail pd = ProblemDetail.forStatus(ex.getStatus());
        pd.setType(URI.create("https://healthmate.vn/errors/" + ex.getErrorCode().toLowerCase().replace('_', '-')));
        pd.setTitle(ex.getStatus().getReasonPhrase());
        pd.setProperty("errorCode", ex.getErrorCode());
        pd.setProperty("requestId", UUID.randomUUID().toString());
        pd.setProperty("messageVi", ex.getMessageVi());
        pd.setProperty("manualFallbackAvailable", false);
        if (!ex.getFieldErrors().isEmpty()) {
            pd.setProperty("fieldErrors", ex.getFieldErrors());
        }
        return pd;
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ProblemDetail handleValidation(MethodArgumentNotValidException ex) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        pd.setType(URI.create("https://healthmate.vn/errors/validation-error"));
        pd.setTitle("Validation Error");
        pd.setProperty("errorCode", "VALIDATION_ERROR");
        pd.setProperty("requestId", UUID.randomUUID().toString());
        pd.setProperty("messageVi", "Dữ liệu đầu vào không hợp lệ.");
        pd.setProperty("manualFallbackAvailable", false);
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(fe ->
            fieldErrors.putIfAbsent(fe.getField(), fe.getDefaultMessage())
        );
        if (!fieldErrors.isEmpty()) {
            pd.setProperty("fieldErrors", fieldErrors);
        }
        return pd;
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ProblemDetail handleUnreadable(HttpMessageNotReadableException ex) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        pd.setType(URI.create("https://healthmate.vn/errors/invalid-payload"));
        pd.setTitle("Bad Request");
        pd.setProperty("errorCode", "INVALID_PAYLOAD");
        pd.setProperty("requestId", UUID.randomUUID().toString());
        pd.setProperty("messageVi", "Định dạng dữ liệu yêu cầu không hợp lệ.");
        pd.setProperty("manualFallbackAvailable", false);
        return pd;
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ProblemDetail handleTypeMismatch(MethodArgumentTypeMismatchException ex) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        pd.setType(URI.create("https://healthmate.vn/errors/validation-error"));
        pd.setTitle("Validation Error");
        pd.setProperty("errorCode", "VALIDATION_ERROR");
        pd.setProperty("requestId", UUID.randomUUID().toString());
        pd.setProperty("messageVi", "Tham số truy vấn không hợp lệ.");
        pd.setProperty("manualFallbackAvailable", false);
        return pd;
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ProblemDetail handleAccessDenied(AccessDeniedException ex) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.FORBIDDEN);
        pd.setType(URI.create("https://healthmate.vn/errors/forbidden"));
        pd.setTitle("Forbidden");
        pd.setProperty("errorCode", "FORBIDDEN");
        pd.setProperty("requestId", UUID.randomUUID().toString());
        pd.setProperty("messageVi", "Bạn không có quyền truy cập tài nguyên này.");
        pd.setProperty("manualFallbackAvailable", false);
        return pd;
    }

    @ExceptionHandler(Exception.class)
    public ProblemDetail handleUnexpected(Exception ex) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);
        pd.setType(URI.create("https://healthmate.vn/errors/internal-error"));
        pd.setTitle("Internal Server Error");
        pd.setProperty("errorCode", "INTERNAL_ERROR");
        pd.setProperty("requestId", UUID.randomUUID().toString());
        pd.setProperty("messageVi", "Hệ thống tạm thời gặp sự cố. Vui lòng thử lại sau.");
        pd.setProperty("manualFallbackAvailable", true);
        return pd;
    }
}
