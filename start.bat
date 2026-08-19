@echo off
set SERVER_PORT=48545
call mvn package -DskipTests -q
if errorlevel 1 exit /b 1
for %%f in (target\*.jar) do (java -jar "%%f" --server.port=48545 & goto :eof)
