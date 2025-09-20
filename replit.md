# Overview

Prayas Seeds is an agricultural startup website focused on organic farming. The application is a full-stack web solution featuring a React frontend with TypeScript, Express.js backend, and PostgreSQL database integration. The website serves as a professional marketing platform to raise brand awareness, showcase organic seed products, and provide contact mechanisms for potential customers. It includes features like product catalogs, team information, contact forms, newsletter subscriptions, and Google Analytics tracking.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom organic farming color palette (earth tones, greens, browns)
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state management
- **Forms**: React Hook Form with Zod validation
- **Analytics**: Google Analytics 4 integration with custom event tracking

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for contact forms and newsletter subscriptions
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development**: Hot reload with Vite integration for seamless development experience

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema**: Defined in shared TypeScript files with Zod validation
- **Tables**: Users, contacts, and newsletter subscriptions
- **Migration**: Drizzle Kit for database schema management

## Authentication and Authorization
- Basic user system implemented with username/password authentication (prepared for future implementation)
- No active authentication required for public-facing features
- Contact and newsletter endpoints are publicly accessible

## External Dependencies
- **Database**: Neon serverless PostgreSQL for production deployment
- **UI Framework**: Radix UI for accessible component primitives
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts integration (Inter, DM Sans, Architects Daughter)
- **Analytics**: Google Analytics 4 for visitor tracking and behavior analysis
- **Build Tools**: Vite for fast development and optimized production builds
- **Deployment**: Configured for Replit deployment with environment variables

The architecture follows a monorepo structure with shared TypeScript schemas, enabling type safety across the full stack while maintaining clear separation between frontend and backend concerns.