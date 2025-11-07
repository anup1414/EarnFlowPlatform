# EarnHub - Multi-Income Platform

## Overview

EarnHub is a comprehensive multi-income earning platform that enables users to generate revenue through four distinct channels: group buying, AI tools reselling, e-commerce, and referral marketing. The platform features a tiered commission system where users earn ₹2,000-₹5,000 per referral based on their tier level, and provides a marketplace for purchasing products at wholesale prices for resale.

Built as a full-stack TypeScript application, EarnHub combines a modern React frontend with an Express.js backend, utilizing PostgreSQL for data persistence and implementing session-based authentication.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing

**UI Component System:**
- Shadcn/UI component library with Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theming system supporting light/dark modes via CSS variables
- Design system inspired by Linear, Stripe Dashboard, and Notion with focus on clean, professional SaaS aesthetics

**State Management:**
- TanStack Query (React Query) for server state management, caching, and data synchronization
- React Context API for authentication state (AuthContext)
- Local storage for persisting user session and theme preferences

**Form Handling:**
- React Hook Form with Zod schema validation via @hookform/resolvers
- Type-safe form validation matching backend schema definitions

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and RESTful API endpoints
- Session-based authentication using express-session with connect-pg-simple for PostgreSQL-backed sessions
- Bcrypt for password hashing with salt rounds

**API Design:**
- RESTful endpoints organized by resource type (/api/auth, /api/products, /api/users)
- Centralized error handling and request logging middleware
- JSON request/response format with Zod schema validation

**Business Logic:**
- Tiered referral commission system with three levels:
  - Starter Tier (0-20 referrals): ₹2,000 per referral
  - Growth Tier (21-100 referrals): ₹3,000 per referral
  - Elite Tier (100+ referrals): ₹5,000 per referral
- Product marketplace with resale margin calculations (resaleMin to resaleMax ranges)
- Referral tracking system linking users through referral codes

### Data Storage

**Database:**
- PostgreSQL via Neon serverless driver (@neondatabase/serverless)
- Drizzle ORM for type-safe database queries and schema management
- WebSocket connections for serverless PostgreSQL compatibility

**Schema Design:**
- **users**: Core user data with authentication credentials, referral codes, earnings tracking, and tier levels
- **products**: Marketplace inventory with categories (AI Tools, E-Commerce, Group Buying), pricing tiers, and resale ranges
- **referrals**: Relationship tracking between referrer and referred users
- **earnings**: Transaction history for commission payouts and product sales
- **orders**: Purchase records linking users to products

**Data Relationships:**
- Self-referential user relationships for referral tree structure
- One-to-many relationships between users and their referrals, earnings, and orders
- Product categories implemented as PostgreSQL enum type for data integrity

### Authentication & Authorization

**Authentication Strategy:**
- Session-based authentication with secure HTTP-only cookies
- Password hashing using bcrypt (10 salt rounds)
- User registration with optional referral code tracking
- Login endpoint returning user object with stats (totalReferrals, totalEarnings, currentTier)

**Session Management:**
- PostgreSQL-backed sessions via connect-pg-simple
- Session data persisted in database for scalability
- Client-side session persistence via localStorage for seamless UX

**Protected Routes:**
- Higher-order component pattern (ProtectedRoute) for client-side route protection
- Auth context provider managing user state across application
- Automatic redirects to /auth for unauthenticated users

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Comprehensive set of accessible component primitives (@radix-ui/react-*)
- **Lucide React**: Icon library for consistent iconography
- **cmdk**: Command palette component for keyboard-driven navigation
- **Vaul**: Drawer component library
- **Embla Carousel**: Touch-friendly carousel component
- **React Day Picker**: Calendar and date picker component
- **Recharts**: Charting library for data visualization

### Development Tools
- **Replit Plugins**: Development environment enhancements (@replit/vite-plugin-*)
  - Runtime error modal overlay
  - Cartographer for code navigation
  - Development banner

### Build & Development
- **TypeScript**: Type system for JavaScript
- **ESBuild**: Fast bundler for server-side code
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **Drizzle Kit**: Database migration and schema management CLI

### Utilities
- **Zod**: Schema validation for runtime type checking
- **class-variance-authority**: Utility for managing component variants
- **clsx & tailwind-merge**: Class name manipulation utilities
- **date-fns**: Date formatting and manipulation library
- **nanoid**: Unique identifier generation

### Database Services
- **Neon**: Serverless PostgreSQL database provider
- WebSocket support for serverless connection pooling
- Environment variable `DATABASE_URL` required for connection

### Asset Management
- Custom Vite alias configuration for assets (@assets)
- Google Fonts integration (Inter, Plus Jakarta Sans)
- Static image assets in attached_assets directory