#!/usr/bin/env bash
set -e
SERVER_PORT=48545
mvn package -DskipTests -q
JAR=$(ls target/*.jar | head -n 1)
exec java -jar "$JAR" --server.port=48545
