# Checks for backend and frontend; details in the "Checks" sections of backend/AGENTS.md and frontend/AGENTS.md.

TEST_DB = docker compose -f docker-compose.test.yml
TEST_DB_ENV = DB_HOST=localhost DB_PORT=5433 DB_NAME=avhbs_test DB_USER=avhbs_test DB_PASSWORD=avhbs_test

.PHONY: check check-backend check-frontend lint-frontend test-integration

check: check-backend check-frontend

check-backend:
	@cd backend && files="$$(gofmt -l .)" && if [ -n "$$files" ]; then echo "Not formatted with gofmt:"; echo "$$files"; exit 1; fi
	cd backend && go vet -tags integration ./...
	cd backend && golangci-lint run ./...
	cd backend && go test ./...

check-frontend: lint-frontend
	cd frontend && npm run build

lint-frontend:
	cd frontend && npm run lint

# Starts the throwaway database, runs the integration tests against it and removes it, also when the tests fail.
test-integration:
	$(TEST_DB) up -d --wait && (cd backend && $(TEST_DB_ENV) go test -count=1 -tags integration ./internal/repo/...); \
	status=$$?; $(TEST_DB) down; exit $$status
