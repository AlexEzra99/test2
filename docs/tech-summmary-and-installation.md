# 🚀 Technical Docs. Installation and set-up

## 🚀 Quick Start

### Prerequisites
- .NET 9.0 SDK
- Node.js 23+
- Yarn 1.22+
- Docker (optional)
- Playwright Browsers

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dotnet-todo-app
   ```
1. **Cope env example and update accordingly**
   ```bash
   cp .env.example .env
   ```
   Then export .env file in your terminal
   ```bash
   set -a && .env && set +a
   ```


2. **Install dependencies**
   ```bash
   yarn install:all
   npx playwright install
   ```

3. **Start both applications**
   ```bash
   yarn dev
   ```

4. **Access the application**
   - 🌐 Frontend: http://localhost:5173
   - 🔧 Backend API: http://localhost:5000
   - 📚 Swagger UI: http://localhost:5000/swagger
   - Seeded user credentials `test-e2e@example.com|FooBar_123`;

## 🛠️ Development

### Code Quality
- ESLint configuration for frontend
- .NET formatting rules for backend
- Pre-commit hooks with Husky
- TypeScript strict mode

### Testing
- Backend: xUnit for unit tests
- Frontend: Component testing with Vitest
- e2e Playwright
- API testing with Swagger UI

Units testing
```bash
yarn test
```

End to End testing
Make sure the backend and frontend are running
```bash
yarn dev
cd frontend
yarn test:e2e
```