# Mini Invoicing Platform

A full-stack invoice management application built with React, TypeScript, Node.js, Express, and Prisma.

## Project Structure

```
mini-invoicing-platform/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Application pages
│   │   ├── services/        # API service layer
│   │   ├── interfaces/      # TypeScript interfaces
│   │   └── main.tsx         # Application entry point
│   ├── package.json
│   └── vite.config.ts
├── backend/                 # Node.js/Express backend API
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business logic
│   │   ├── repositories/    # Data access layer
│   │   ├── middlewares/     # Express middlewares
│   │   ├── models/          # Data models
│   │   ├── routes/          # API routes
│   │   ├── schemas/         # Validation schemas
│   │   ├── telemetry/       # Prometheus metrics
│   │   └── utils/           # Utility functions
│   ├── tests/               # Unit and integration tests
│   ├── docs/                # API documentation
│   ├── prisma/              # Database schema and migrations
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## Features

- 📋 **Invoice Management**: Create, view, and manage invoices
- 🛍️ **Product Management**: Add multiple items per invoice with product codes
- 💰 **Automatic Calculations**: Subtotal, tax, and total calculations
- 📱 **Responsive Design**: Mobile-first UI with DaisyUI components
- 🔍 **Data Tables**: Sortable and filterable invoice listings
- 📊 **Metrics**: Prometheus metrics for monitoring
- 🧪 **Testing**: Comprehensive backend unit tests
- 📚 **API Documentation**: OpenAPI/Swagger documentation

## Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TanStack Query** - Server state management
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **Prisma** - Database ORM
- **Jest** - Testing framework
- **Joi** - Validation library
- **Winston** - Logging
- **Swagger** - API documentation
- **Prometheus** - Metrics collection

## Prerequisites

- Node.js (v18.19.1 or higher)
- npm or yarn
- Database (PostgreSQL, MySQL, or SQLite)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd mini-invoicing-platform
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database connection details

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your API base URL

# Start development server
npm run dev
```

## Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://username:password@localhost:5432/invoicing_db"
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Development

### Starting the Application

1. **Start Backend** (Terminal 1):
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Frontend** (Terminal 2):
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access the Application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - API Documentation: http://localhost:5000/api-docs
   - Metrics: http://localhost:5000/api/metrics

### Available Scripts

#### Backend
```bash
npm run dev          # Start development server with hot reload
npm run build        # Build TypeScript to JavaScript
npm run start        # Start production server
npm run test         # Run unit tests
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
npm run docs:generate # Generate API documentation
```

#### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## API Endpoints

### Invoices
- `GET /api/invoices` - Get all invoices
- `GET /api/invoices/:id` - Get invoice by ID
- `POST /api/invoices` - Create new invoice
- `PUT /api/invoices/:id` - Update invoice
- `DELETE /api/invoices/:id` - Delete invoice

### Metrics
- `GET /api/metrics` - Prometheus metrics

## Database Schema

### Invoice
- `id` - Unique identifier
- `invoice_number` - Auto-generated invoice number
- `customer_name` - Customer name
- `customer_address` - Customer address
- `date` - Invoice date
- `subtotal` - Calculated subtotal
- `total` - Final total amount
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### InvoiceItem
- `id` - Unique identifier
- `invoice_id` - Foreign key to invoice
- `product_code` - Product identifier
- `description` - Item description
- `quantity` - Item quantity
- `price` - Unit price
- `total_price` - Calculated line total

## Testing

### Backend Tests
```bash
cd backend
npm test                 # Run all tests
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Run tests with coverage
```

Test coverage includes:
- Invoice service unit tests
- Prometheus metrics tests
- Validation schema tests

## Monitoring

The application includes Prometheus metrics for monitoring:

- **Default Node.js metrics**: CPU, memory, event loop lag
- **Custom metrics**: Available at `/api/metrics`
- **Health checks**: Server status and database connectivity

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## Architecture Decisions

- **Clean Architecture**: Separation of concerns with layers (controllers, services, repositories)
- **SOLID Principles**: Dependency injection and interface segregation
- **Type Safety**: Full TypeScript implementation across frontend and backend
- **Validation**: Joi schemas for request validation
- **Error Handling**: Centralized error handling with custom error classes
- **API Design**: RESTful API with consistent response formats
- **State Management**: TanStack Query for server state, React hooks for local state

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue on the GitHub repository or contact the development team.