# Multi-Tenant SaaS Frontend

A complete React frontend for a multi-tenant SaaS application with authentication, user management, and company isolation.

## Features

- 🔐 **Authentication**: JWT-based login and registration
- 🏢 **Multi-Tenant**: Complete company isolation
- 👥 **User Management**: Admin can manage users within their company
- 📊 **Dashboard**: Company-specific analytics and metrics
- 🔒 **Protected Routes**: Role-based access control
- 📱 **Responsive Design**: Mobile, tablet, and desktop friendly

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Build Tool**: Vite

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main application layout
│   └── ProtectedRoute.tsx # Route protection component
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication state management
├── pages/              # Application pages
│   ├── Login.tsx       # User login page
│   ├── Register.tsx    # Company registration page
│   ├── Dashboard.tsx   # Main dashboard
│   └── Users.tsx       # User management (admin only)
├── services/           # API service layer
│   └── api.ts          # HTTP client and API endpoints
├── types/              # TypeScript type definitions
│   └── index.ts        # Application types
└── App.tsx            # Main application component
```

## API Integration

The frontend is designed to work with a backend API with the following endpoints:

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register-company` - Company registration
- `GET /api/auth/profile` - Get user profile

### Dashboard Endpoints
- `GET /api/dashboard` - Get company dashboard data

### User Management Endpoints
- `GET /api/users` - Get company users (admin only)
- `POST /api/users` - Create new user (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

## Environment Variables

Create a `.env` file with:

```env
VITE_API_URL=YOUR_API_KEY
```

Replace `YOUR_API_KEY` with your backend API URL (e.g., `http://localhost:3001/api`).

**Note**: Vite uses `VITE_` prefix for environment variables instead of `REACT_APP_`.

## Getting Started

1. Install dependencies:
```bash
yarn install
```

2. Set up environment variables:
```bash
# Edit the .env file with your API URL
VITE_API_URL=http://localhost:3001/api
```

3. Start the development server:
```bash
yarn dev
```

## Multi-Tenant Architecture

The application implements multi-tenancy through:

1. **Company Isolation**: Each user belongs to a company
2. **JWT Tokens**: Include company_id for data isolation
3. **Protected Routes**: Ensure users only access their company's data
4. **Role-Based Access**: Admin users can manage other users in their company

## Authentication Flow

1. **Company Registration**: Creates a new company and admin user
2. **User Login**: Authenticates and receives JWT token
3. **Token Storage**: JWT stored in localStorage
4. **API Requests**: Token included in Authorization header
5. **Route Protection**: Private routes check authentication status

## Features by Role

### Admin Users
- View company dashboard
- Manage company users (CRUD operations)
- Access all company data

### Regular Users
- View company dashboard
- Access personal data only
- Cannot manage other users

## Deployment Ready

The application is configured for easy deployment:

- **Build Command**: `yarn build`
- **Deploy Platforms**: Vercel, Netlify, or any static hosting
- **Environment Variables**: Configure `VITE_API_URL` in your deployment platform

## Security Features

- JWT token validation
- Protected routes with role checking
- Multi-tenant data isolation
- Input validation on forms
- Error handling with user feedback

## Responsive Design

The application is fully responsive with:
- Mobile-first design approach
- Tailwind CSS breakpoints
- Flexible grid layouts
- Touch-friendly interfaces

## Vite Configuration

This project uses Vite for build tooling, which provides:
- Fast HMR (Hot Module Replacement)
- TypeScript support out of the box
- Environment variables with `VITE_` prefix
- Optimized production builds
