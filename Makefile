SHELL := /bin/bash
.PHONY: compile package run clean docker-up docker-down
compile:
	mvn compile -q
package:
	mvn package -DskipTests -q
run:
	bash ./start.sh
clean:
	mvn clean
docker-up:
	docker compose up --build
docker-down:
	docker compose down
