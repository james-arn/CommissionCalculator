# Getting Started

## Prerequisites
- .NET 8.0 SDK (or .NET 6.0+)
- Node.js 16+
- npm

## Running the Project

### 1. Start the Backend API
```bash
cd api
dotnet restore
dotnet run --urls="http://localhost:5000"
```
API will be available at: http://localhost:5000
Swagger docs at: http://localhost:5000/swagger

### 2. Start the Frontend (in a new terminal)
```bash
cd ui
npm install
npm start
```
React app will be available at: http://localhost:3000

## Testing

### Frontend Tests
```bash
cd ui
npm test
```
**Note:** Current tests use mocked API calls (Jest/jsdom limitation). For real integration testing, see below.

### Manual Testing
1. Open http://localhost:3000 in your browser
2. Enter test values:
   - Local Sales Count: 10
   - Foreign Sales Count: 10  
   - Average Sale Amount: 100
3. Click "Calculate"
4. Expected results:
   - FCamara Commission: £550
   - Competitor Commission: £95.50

### API Testing
Test the API directly with curl:
```bash
curl -X POST http://localhost:5000/Commision \
  -H "Content-Type: application/json" \
  -d '{"LocalSalesCount": 10, "ForeignSalesCount": 10, "AverageSaleAmount": 100}'
```

---

# Implementation Notes

**Time spent: 1.5 hours max**

## What was implemented:
- ✅ C# cleaned up unneeded references to Weather Reports
- ✅ C# API with correct commission calculation logic
- ✅ Production-ready CORS configuration
- ✅ React frontend with form validation and API integration
- ✅ TDD approach with component tests on frontend
- ✅ Error handling and loading states
- ✅ Currency formatting utility
- ✅ Clean, mobile-responsive UI

## If I had more time, I would implement:

### CSS / Component Library
- **Tailwind CSS** for consistent, utility-first styling
- **Component library** (e.g., Chakra UI, MUI) instead of inline styles
- Used LLM to save time but avoided unnecessary dependencies

### API Layer
- **Axios** with centralised instance and interceptors for error handling
- **TanStack Query** for server state, client caching & hooks (loading/error states)
- Environment variables for API base URLs

### Error Handling & Validation
- **API input validation** - Model validation attributes ([Required], [Range]) and ModelState checks
- **Controller error handling** - Try-catch blocks for overflow/business rule violations  
- **Axios interceptors** for detailed status errors (and use toasts)
- **API hooks** from TanStack Query for cleaner, centralized, consistent error states
- **Component-level error boundaries** for JS exceptions/crashes
- **Sentry** for production logging and error tracking

### State Management
- **useContext, Zustand/Redux** if global client state needed (overkill for this project)

### Testing
- **Playwright/Cypress** for E2E testing with real API calls and browser automation
- **Jest integration tests** that can make real network requests (currently limited by jsdom)
- **C# unit tests** for backend logic validation
- **Current limitation:** Jest tests use mocked API calls due to jsdom restrictions. Real integration testing requires E2E tools. 

### Documentation
- **Storybook** for component documentation
- **TypeScript** for in code documentation

### Accessibility
- **ARIA labels** and semantic HTML
- **Keyboard navigation**
- **Screen reader** compatibility

### Security & Performance  
- **Rate limiting** to prevent DoS attacks
- **Authentication/Authorization** if needed for business use
- **Request size limits** to prevent large payloads
- **Input sanitization** and validation
- **HTTPS enforcement** in production

### Standards & Tooling
- **ESLint/Prettier** with pre-commit hooks (Husky)
- **TypeScript** for type safety
- **Conventional commits**

### Architecture
- **Feature-based** folder structure (/features/commission-calculator)
- **Unidirectional data flow**
- **Component separation**: 
  - `CommissionForm`
  - `CommissionResults` 
  - `InputField` (reusable)
  - `ErrorAlert` (reusable)

  
# Technical Task:

You are finishing implementing a Commission Calculator.

There is an API in place and a react application.
The controller is created but the code is unfinished.

Your job is to finish the technical task:
 - Connect the backend and frontend
 - Implement the calculation in the C# controller

Develop this at **production quality**.

The code is imcomplete on purpose, it's a simulation of how most work is done, good luck:

# Business rules

 At FCamara, we pay 20% commission for Local Sales and 35% commission on Foreign Sales.
 Our competitons only pay 2% commission and 7.55% on Foreign Sales.

Example:
- Local Sales count: 10
- Foreign Sales Count: 10
- Average Sales Amount: £100

FCamara Commission: £550
    Local Sales Commission = 20% * 10 sales * 100 average sale
    Foreign Sales Commission = 35% * 10 sales * 100 average sales
Competitor Commission: £95.5
    Local Sales Commission = 2% * 10 sales * 100 average sale
    Foreign Sales Commission = 7.55% * 10 sales * 100 average sales

---