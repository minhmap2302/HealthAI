package vn.healthmate.api.config;

import java.net.URI;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ProblemDetail handleValidation(MethodArgumentNotValidException ex) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        pd.setType(URI.create("https://healthmate.vn/errors/validation-error"));
        pd.setTitle("Validation Error");
        pd.setProperty("errorCode", "VALIDATION_ERROR");
        pd.setProperty("requestId", UUID.randomUUID().toString());
        pd.setProperty("messageVi", "Dữ liệu đầu vào không hợp lệ.");
        pd.setProperty("manualFallbackAvailable", true);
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
