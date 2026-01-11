# === General ===

up:
	docker-compose up -d --force-recreate codexis-web codexis-server postgres

down:
	docker-compose down

logs:
	docker-compose logs -f

unrootify:
	sudo chown -R $$(id -u):$$(id -g) .

# === Frontend (Vite + React) ===

up-web:
	docker-compose up -d --force-recreate codexis-web

install-web:
	docker-compose run --rm codexis-web npm install

into-web:
	docker-compose exec codexis-web bash

# === Backend (TS + Nodemon) ===

up-server:
	docker-compose up -d --force-recreate codexis-server

install-server:
	docker-compose run --rm codexis-server npm install

into-server:
	docker-compose exec codexis-server bash

# === Database (PostgreSQL) ===

up-db:
	docker-compose up -d --force-recreate postgres

logs-db:
	docker-compose logs -f postgres

into-db:
	docker-compose exec postgres bash

psql-db:
	docker exec -it codexis-db psql -U postgres -d authdb


# === Build Commands ===

build-web:
	cd codexis-web && npm install && npm run build

build-server:
	cd codexis-server && npm install && npm run build

build: build-web build-server
