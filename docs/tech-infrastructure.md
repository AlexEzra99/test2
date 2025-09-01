# Infrastructure

### Backend (.NET Core 9.0)
- **Framework**: ASP.NET Core 9.0
- **Database**: SQLite with Entity Framework Core
- **Authentication**: ASP.NET Core Identity with JWT
- **Architecture**: Clean Architecture with Repository Pattern
- **API**: RESTful API with Swagger documentation

### Frontend (Vue.js 3)
- **Framework**: Vue 3 with Composition API
- **UI Library**: Vuetify 3
- **State Management**: Pinia
- **Routing**: Vue Router 4
- **Build Tool**: Vite
- **Styling**: Custom CSS with Inter font family

### Docker Development

1. **Build and start services**
   ```bash
   yarn docker:build
   yarn docker:up
   ```

2. **View logs**
   ```bash
   yarn docker:logs
   ```

## 🔌 API Endpoints

### Public Endpoints
- `GET /health` - Health check endpoint

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Protected Endpoints (Require JWT)
- `GET /api/todo` - Get all user todos
- `GET /api/todo/{id}` - Get specific todo
- `POST /api/todo` - Create new todo
- `PATCH /api/todo/{id}` - Update todo
- `DELETE /api/todo/{id}` - Delete todo