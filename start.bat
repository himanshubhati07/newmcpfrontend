@echo off
set SERVER_PORT=35459
call mvn package -DskipTests -q
if errorlevel 1 exit /b 1
for %%f in (target\*.jar) do set JAR=%%f
java -jar "%JAR%" --server.port=35459
