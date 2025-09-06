# replit.md

## Overview

WebDash is an AI-powered website builder that generates complete, functional websites from simple text descriptions in seconds. The application combines artificial intelligence with a modern React frontend and Express.js backend to create a seamless website generation experience. Users can describe their website concept, customize the generated content through AI chat interactions, and publish professional-grade sites with built-in hosting, SEO optimization, and e-commerce capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom dark theme and CSS variables for design tokens
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API structure with `/api` prefix
- **Development Setup**: Hot reloading with Vite dev server integration
- **Error Handling**: Centralized error middleware with structured responses

### Data Storage Architecture
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: PostgreSQL sessions with connect-pg-simple
- **Development Storage**: In-memory storage implementation for local development

### Authentication & User Management
- **User Schema**: Simple user model with username/password authentication
- **Password Security**: Planned implementation for password hashing
- **Session Management**: Server-side sessions stored in PostgreSQL
- **Type Safety**: Zod schemas for input validation and TypeScript for compile-time safety

### UI/UX Design Patterns
- **Design System**: Custom dark theme with orange/primary color scheme
- **Typography**: Inter font family with custom font loading
- **Component Architecture**: Modular section-based components (Hero, Features, Pricing, etc.)
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Radix UI primitives provide built-in accessibility features

### Development & Build Process
- **Build Tool**: Vite for fast development and optimized production builds
- **TypeScript Configuration**: Strict mode with path mapping for clean imports
- **Code Organization**: Shared types and schemas between client and server
- **Asset Management**: Vite handles static assets with automatic optimization

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React router
- **drizzle-orm** & **drizzle-kit**: Type-safe ORM and migration tools
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **zod**: Runtime type validation and schema parsing

### UI Component Libraries
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **lucide-react**: Modern icon library
- **embla-carousel-react**: Touch-friendly carousel component
- **cmdk**: Command palette component

### Development Tools
- **tailwindcss**: Utility-first CSS framework
- **postcss** & **autoprefixer**: CSS processing pipeline
- **@replit/vite-plugin-***: Replit-specific development plugins
- **tsx**: TypeScript execution for development server

### Database & Session Management
- **connect-pg-simple**: PostgreSQL session store for Express
- **pg**: PostgreSQL client library (implied dependency)

### Utility Libraries
- **class-variance-authority**: Type-safe CSS class composition
- **clsx** & **tailwind-merge**: Conditional CSS class utilities
- **date-fns**: Modern date manipulation library
- **nanoid**: URL-safe unique ID generator

The application is designed as a modern, type-safe full-stack solution with clear separation between client and server concerns, utilizing industry-standard tools for reliability and maintainability.