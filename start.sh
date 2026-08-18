#!/usr/bin/env bash
set -euo pipefail
SERVER_PORT=35459
mvn package -DskipTests -q
JAR=$(find target -maxdepth 1 -name '*.jar' ! -name '*.original' -print -quit)
java -jar "$JAR" --server.port=35459
