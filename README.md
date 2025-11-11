# Employee Management System

A React TypeScript application for displaying employee details from Oracle database in a table format.

## Features

- Clean, responsive employee table interface
- Real-time data fetching from Oracle database (to be implemented)
- Modern React with TypeScript
- Professional UI design similar to existing company applications

## Project Structure

```
src/
├── components/          # Reusable React components
│   └── EmployeeTable.tsx
├── pages/              # Page components
│   └── EmployeeDashboard.tsx
├── css/                # Stylesheets
│   ├── App.css
│   └── EmployeeTable.css
├── lib/                # Services and utilities
│   └── employeeService.ts
├── types/              # TypeScript type definitions
│   └── Employee.ts
├── App.tsx             # Main App component
└── main.tsx           # Application entry point
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables in `.env`:
   ```
   ORACLE_HOST=your_oracle_host
   ORACLE_PORT=1521
   ORACLE_SERVICE_NAME=your_service_name
   ORACLE_USERNAME=your_username
   ORACLE_PASSWORD=your_password
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the application.

## Employee Table Columns

The application displays the following employee information:
- Transaction Type
- First Name
- Last Name
- Employee ID
- Email Address
- Active Status (Y/N)
- Organization Unit 1
- Organization Unit 2

## API Integration

Currently using mock data for development. The `employeeService.ts` file contains placeholders for Oracle API integration. Replace the mock functions with actual API calls when the backend is ready.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Technology Stack

- React 18
- TypeScript
- Vite
- CSS3 with modern styling
- Environment-based configuration