package vn.healthmate.api.config;

import java.net.URI;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.orm.ObjectOptimisticLockingFailureException;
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

    @ExceptionHandler(ObjectOptimisticLockingFailureException.class)
    public ProblemDetail handleOptimisticLock(ObjectOptimisticLockingFailureException ex) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.CONFLICT);
        pd.setType(URI.create("https://healthmate.vn/errors/application-already-reviewed"));
        pd.setTitle("Conflict");
        pd.setProperty("errorCode", "APPLICATION_ALREADY_REVIEWED");
        pd.setProperty("requestId", UUID.randomUUID().toString());
        pd.setProperty("messageVi", "Bản ghi đã được xử lý bởi thao tác đồng thời khác. Vui lòng tải lại.");
        pd.setProperty("manualFallbackAvailable", false);
        return pd;
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ProblemDetail handleDataIntegrityViolation(DataIntegrityViolationException ex) {
        String msg = ex.getMostSpecificCause() != null ? ex.getMostSpecificCause().getMessage() : "";
        if (msg != null && (msg.contains("uk_one_active_coach_per_client") || msg.contains("active_client_id"))) {
            ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.CONFLICT);
            pd.setType(URI.create("https://healthmate.vn/errors/active-coach-already-exists"));
            pd.setTitle("Conflict");
            pd.setProperty("errorCode", "ACTIVE_COACH_ALREADY_EXISTS");
            pd.setProperty("requestId", UUID.randomUUID().toString());
            pd.setProperty(
                "messageVi",
                "Khách hàng hiện đã có Huấn luyện viên đang đồng hành. Vui lòng kết thúc phân công hiện tại trước khi đề xuất hoặc chấp nhận phân công mới."
            );
            pd.setProperty("manualFallbackAvailable", false);
            return pd;
        }
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.CONFLICT);
        pd.setType(URI.create("https://healthmate.vn/errors/data-integrity-conflict"));
        pd.setTitle("Conflict");
        pd.setProperty("errorCode", "DATA_INTEGRITY_CONFLICT");
        pd.setProperty("requestId", UUID.randomUUID().toString());
        pd.setProperty("messageVi", "Yêu cầu xung đột với dữ liệu hiện tại. Vui lòng tải lại và thử lại.");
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
