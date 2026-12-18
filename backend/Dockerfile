# Stage 1: Build with pinned Eclipse Temurin JDK 21
FROM eclipse-temurin:21.0.13_9-jdk-jammy@sha256:a8b6e4da662e2ff710459e76be515a14746045c7a7493531d0901ca10a231501 AS builder
WORKDIR /app
COPY gradlew gradlew.bat settings.gradle build.gradle ./
COPY gradle ./gradle
RUN sed -i 's/\r$//' gradlew && chmod +x gradlew
COPY src ./src
RUN ./gradlew --no-daemon bootJar -x test

# Stage 2: Minimal runtime with pinned Eclipse Temurin JRE 21
FROM eclipse-temurin:21.0.13_9-jre-jammy@sha256:f1ad2fff1437cbcf7be96408f264ad5d2128fad9cf262f88f1827a84e60d246e
WORKDIR /app
RUN useradd --system --uid 1001 healthmate
COPY --from=builder /app/build/libs/*.jar app.jar
USER 1001
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
