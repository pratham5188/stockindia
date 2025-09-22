# Indian Stock Market Prediction App

## Overview

This is a comprehensive Indian stock market prediction platform that combines real-time market data with AI-powered forecasting capabilities. The application focuses specifically on NSE and BSE listed companies, providing users with today's and tomorrow's price predictions, watchlists, market analysis, and comprehensive stock information.

The platform serves as a complete financial dashboard for Indian equity markets, featuring advanced search capabilities, interactive charts, market indices tracking, and personalized watchlists with AI-generated predictions to help users make informed investment decisions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, built using Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS with custom design system following Material Design principles optimized for financial applications
- **UI Components**: shadcn/ui component library with Radix UI primitives for accessible, customizable components
- **State Management**: TanStack Query (React Query) for server state management with intelligent caching and background updates
- **Routing**: Wouter for lightweight client-side routing
- **Theme System**: Dark/light mode toggle with CSS custom properties for consistent theming across financial charts and data displays

### Backend Architecture
- **Runtime**: Node.js with Express.js providing RESTful API endpoints
- **Language**: TypeScript for type safety across the entire application stack
- **API Design**: REST architecture with dedicated endpoints for stocks, predictions, watchlists, and market data
- **Session Management**: Express sessions with PostgreSQL session store for user authentication and preferences

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Neon serverless hosting for scalability
- **ORM**: Drizzle ORM with type-safe schema definitions and migrations
- **Schema Design**: Normalized tables for users, stocks, stock prices, predictions, watchlists, and market indices
- **Data Relationships**: Foreign key constraints ensuring data integrity between users, stocks, and their associated data

### Authentication and Authorization
- **Session-based Authentication**: Server-side sessions stored in PostgreSQL for secure user management
- **User Management**: Custom user system with username/password authentication
- **Authorization**: Route-level protection for user-specific features like watchlists and predictions

### External Dependencies
- **AI Integration**: Google Gemini AI (gemini-2.5-flash/pro) for generating stock price predictions with confidence scores and reasoning
- **Stock Data**: Mock data service simulating real-time stock prices (designed to be replaced with actual market data APIs)
- **Market Data**: Comprehensive Indian stock database covering major NSE and BSE listed companies across all sectors
- **WebSocket Support**: Infrastructure ready for real-time price updates using WebSocket connections

### Key Design Patterns
- **Component Composition**: Modular React components following single responsibility principle
- **Service Layer**: Dedicated services for prediction generation and stock data management
- **Repository Pattern**: Storage interface abstraction allowing for easy database provider switching
- **Error Boundaries**: Comprehensive error handling with user-friendly fallbacks
- **Performance Optimization**: Query caching, component memoization, and lazy loading for optimal user experience

### Financial Domain Features
- **Market Indices**: Real-time tracking of major Indian indices (NIFTY, SENSEX)
- **Stock Search**: Advanced search with autocomplete for 500+ Indian companies
- **Price Predictions**: AI-powered today/tomorrow price forecasts with confidence indicators
- **Technical Analysis**: Basic technical indicators and price movement analysis
- **Sector Analysis**: Stock categorization by sectors and industries for better market understanding