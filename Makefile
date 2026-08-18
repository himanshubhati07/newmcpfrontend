.PHONY: compile package run docker-up docker-down
compile:
	mvn compile -q
package:
	mvn package -DskipTests -q
run:
	bash ./start.sh
docker-up:
	docker compose up --build
docker-down:
	docker compose down
