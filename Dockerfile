FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /workspace
COPY pom.xml .
RUN mvn dependency:go-offline -q
COPY src src
RUN mvn package -DskipTests -q

FROM eclipse-temurin:17-jre
WORKDIR /app
RUN useradd --system --uid 10001 spring
COPY --from=build /workspace/target/app-0.1.0.jar app.jar
USER spring
EXPOSE 35459
ENTRYPOINT ["java","-jar","/app/app.jar","--server.port=35459"]
