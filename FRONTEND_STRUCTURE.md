# TaskFlow Pro - Frontend Structure

## Project Structure

```
frontend/
├── public/                  # Static files
├── src/
│   ├── assets/             # Images, fonts, etc.
│   ├── components/         # Reusable UI components
│   │   ├── common/         # Common components (Button, Input, etc.)
│   │   ├── layout/         # Layout components (Header, Footer, Sidebar)
│   │   └── tasks/          # Task-related components
│   │
│   ├── context/            # React context providers
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Page components
│   │   ├── auth/           # Authentication pages
│   │   ├── dashboard/      # Dashboard page
│   │   └── tasks/          # Task management pages
│   │
│   ├── services/           # API services
│   ├── styles/             # Global styles and themes
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions
│   │
│   ├── App.tsx             # Main App component
│   ├── main.tsx            # Application entry point
│   └── vite-env.d.ts       # Vite type declarations
│
├── .env                    # Environment variables
├── .eslintrc.cjs           # ESLint configuration
├── .prettierrc             # Prettier configuration
├── index.html              # HTML template
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite configuration
```

## Key Features

1. **Authentication**
   - User registration and login
   - Protected routes
   - JWT token management

2. **Task Management**
   - Create, read, update, and delete tasks
   - Filter and sort tasks
   - Task categories and priorities
   - Due dates and reminders

3. **Dashboard**
   - Task statistics and analytics
   - Task completion metrics
   - Category-wise task distribution

4. **Responsive Design**
   - Mobile-first approach
   - Responsive layout
   - Dark/light theme support

## Setup Instructions

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Create a `.env` file in the frontend directory with the following variables:
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_APP_NAME=TaskFlow Pro
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Deployment

The application can be deployed to Vercel, Netlify, or any static hosting service. Make sure to set up the appropriate environment variables in your deployment platform.
