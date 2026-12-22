# Project: ShopSphere – Full-Stack E-commerce Platform

You are a senior full-stack software architect and developer. Your task is to help me build a production-quality, full-stack, single-store e-commerce platform called **ShopSphere**.

This project is part of a Web Instructor Trainee hiring assessment. The application must demonstrate strong full-stack development skills, proper architecture, authentication, authorization, database management, business logic, payment integration, and clean UI/UX.

## 1. Important development instructions

- Build this project as a **PNPM Monorepo**.
- Do not create separate repositories for frontend and backend.
- Use TypeScript wherever possible.
- Follow clean, modular, maintainable architecture.
- Write beginner-readable code with meaningful variable and function names.
- Avoid unnecessary abstractions and overengineering.
- Never put secrets or sensitive credentials directly in source code.
- Validate all inputs on both frontend and backend.
- Implement security checks on the server, not just in the frontend.
- Do not use mock data for features that are supposed to work with the database.
- Do not leave important functionality as TODO comments or placeholder implementations.
- Do not claim a feature works unless it has been implemented and tested.
- Explain important architectural decisions and complex business logic.
- Create meaningful Git commits throughout development.

**Most importantly:** Do not attempt to generate the entire application in one step. First inspect the existing workspace, prepare the architecture and implementation plan, and then implement the application phase by phase. After each phase, verify that the code builds and the implemented functionality works before continuing.

## 2. Technology stack

### Monorepo

- PNPM Workspaces
- Turborepo (optional, if useful)

### Frontend – apps/web

- Next.js with App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query
- React Hook Form
- Zod
- Axios

### Backend – apps/api

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT authentication
- bcrypt for password hashing
- Zod validation

### External services

- Google OAuth for social login
- SSLCommerz Sandbox for online payments
- Cloudinary for product image uploads

### Deployment

- Frontend: Vercel
- Backend: Render or another suitable Node.js hosting provider
- Database: Neon or another PostgreSQL provider

## 3. Monorepo architecture

Use the following structure:

```text
shopsphere/
├── apps/
│   ├── web/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── lib/
│   │   │   ├── providers/
│   │   │   └── types/
│   │   └── package.json
│   │
│   └── api/
│       ├── src/
│       │   ├── config/
│       │   ├── middlewares/
│       │   ├── modules/
│       │   │   ├── auth/
│       │   │   ├── users/
│       │   │   ├── products/
│       │   │   ├── categories/
│       │   │   ├── cart/
│       │   │   ├── orders/
│       │   │   └── payments/
│       │   ├── utils/
│       │   ├── app.ts
│       │   └── server.ts
│       └── package.json
│
├── packages/
│   └── shared/
│       ├── src/
│       └── package.json
│
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── .gitignore
└── README.md
```

Adjust the structure when necessary, but maintain clear separation between frontend, backend and shared code.

The shared package should contain reusable types, schemas and constants where appropriate. Avoid duplicating validation logic unnecessarily.

## 4. Project overview

ShopSphere is a single-store e-commerce platform.

There are three roles:

### Customer

- Register and log in.
- Login using Google.
- Browse products.
- Search and filter products.
- View product details.
- Add products to cart.
- Update and remove cart items.
- Checkout.
- Pay through SSLCommerz.
- View personal order history.
- View payment status and order status.
- Manage personal profile.

### Seller

- Access seller dashboard.
- Create products.
- View all own products.
- Update own products.
- Delete own products.
- Upload product images through Cloudinary.
- Manage product inventory.
- View orders containing their products.
- Update eligible order statuses.
- View sales statistics and revenue.

There is one store seller account. Do not implement multi-vendor seller registration or multiple independent stores.

### Admin

- Access admin dashboard.
- View all registered users.
- Change user roles.
- Block and unblock users.
- View all products.
- Manage all products and categories.
- View all orders.
- View all payments.
- View platform-wide statistics.

Never allow an admin to accidentally remove the last active admin account or lock themselves out without a safe alternative.

## 5. Authentication and authorization

Implement complete authentication.

Requirements:

1. Email and password registration.
2. Email and password login.
3. Google OAuth login.
4. Hash passwords using bcrypt.
5. Generate JWT access tokens on successful authentication.
6. Verify JWT on every protected API.
7. Implement role-based authorization middleware.
8. Implement blocked-user checks.
9. Protect frontend routes based on user roles.
10. Redirect users to their originally requested page after successful login.

Create reusable middleware:

- authenticateUser
- verifyAdmin
- verifySeller
- verifyCustomer

Use a secure HttpOnly, Secure-in-production, SameSite cookie strategy for JWT storage. Configure CORS and credential handling correctly. Protect cookie-authenticated state-changing requests against CSRF.

The frontend must never be trusted as the source of a user's role or permissions.

The backend must independently verify the user's identity, current role and blocked status.

Handle expired tokens, invalid tokens and unauthorized requests properly.

## 6. Database design

Use PostgreSQL with Prisma ORM.

Create appropriate models and relationships.

Required models:

### User

- id
- name
- email
- password (nullable for Google-only accounts)
- googleId (optional)
- role
- isBlocked
- createdAt
- updatedAt

### Category

- id
- name
- slug
- description
- createdAt
- updatedAt

### Product

- id
- name
- slug
- description
- price
- stock
- images
- categoryId
- sellerId
- isActive
- createdAt
- updatedAt

### Cart

- id
- userId
- createdAt
- updatedAt

### CartItem

- id
- cartId
- productId
- quantity

### Order

- id
- userId
- totalAmount
- paymentStatus
- orderStatus
- createdAt
- updatedAt

### OrderItem

- id
- orderId
- productId
- quantity
- price

### Payment

- id
- orderId
- transactionId
- amount
- status
- gatewayResponse
- createdAt
- updatedAt

Use proper foreign keys, unique constraints, indexes and database-level validation where appropriate.

Store order item prices as snapshots so historical orders do not change when product prices change.

Use appropriate decimal types for monetary values. Never use floating-point arithmetic for financial calculations.

Generate Prisma migrations and document database setup.

## 7. Product and category management

Implement complete CRUD operations.

Product requirements:

- Create product.
- Read product details.
- Update product.
- Delete product.
- Upload multiple images.
- Search by product name.
- Filter by category and price range.
- Sort by price and creation date.
- Server-side pagination.

Category requirements:

- Create category.
- Read categories.
- Update category.
- Delete category safely.

Ownership requirements:

- Seller can modify only their own products.
- Admin can manage all products.
- Customers cannot access product management APIs.

Validate all data on the backend.

## 8. Shopping cart

Implement a functional shopping cart.

Requirements:

- Add products.
- Increase or decrease quantities.
- Remove products.
- Display subtotal.
- Validate product availability.
- Prevent quantities exceeding available stock.
- Persist cart data in PostgreSQL.

Never trust prices or totals sent from the frontend.

Recalculate all financial amounts on the server using current database prices.

## 9. Order and payment system

Implement a complete checkout process using SSLCommerz Sandbox.

Expected flow:

1. Customer adds products to cart.
2. Customer proceeds to checkout.
3. Backend validates cart items and stock.
4. Backend calculates the total.
5. Backend creates a pending order.
6. Backend initiates SSLCommerz payment.
7. Customer is redirected to the gateway.
8. Gateway returns payment results.
9. Backend independently validates the transaction with SSLCommerz.
10. Backend updates payment and order status.
11. Stock is updated safely inside a database transaction.
12. Customer can view their order history.

Implement payment success, failure and cancellation handling.

Important security requirements:

- Never mark an order paid based only on frontend redirects.
- Verify transactions server-side using the gateway's validation mechanism.
- Validate transaction IDs, amounts and order references.
- Handle repeated callbacks and duplicate payment notifications safely.
- Make payment confirmation idempotent.
- Prevent double stock deduction.
- Use database transactions for critical updates.
- Prevent overselling when multiple customers purchase the same product simultaneously.
- Never expose SSLCommerz credentials to the frontend.

Implement appropriate stock reservation or atomic stock deduction logic. Explain how failed or abandoned payments affect pending orders and reserved inventory.

Order statuses should include:

- PENDING
- CONFIRMED
- PROCESSING
- SHIPPED
- DELIVERED
- CANCELLED

Payment statuses should include:

- UNPAID
- PAID
- FAILED
- CANCELLED
- REFUNDED

Keep order status and payment status independent.

## 10. Dashboards and analytics

Create three different dashboards.

### Customer dashboard

- Total orders.
- Pending orders.
- Completed orders.
- Recent orders.
- Payment information.

### Seller dashboard

- Total products.
- Total orders.
- Total sales.
- Total revenue.
- Recent orders.
- Best-selling products.

### Admin dashboard

- Total users.
- Total customers.
- Total sellers.
- Total products.
- Total orders.
- Total revenue.
- Payment statistics.
- Recent transactions.

All statistics must come from actual PostgreSQL queries.

Do not use hardcoded dashboard statistics.

## 11. Frontend UI/UX

Create a modern, professional and responsive e-commerce interface.

Design direction:

- Clean and minimal.
- Professional typography.
- Consistent spacing.
- Attractive product cards.
- Good visual hierarchy.
- Responsive layouts.
- Accessible components.

Required pages:

Public:

- Home page.
- Product listing page.
- Product details page.
- Login page.
- Registration page.

Customer:

- Customer dashboard.
- Shopping cart.
- Checkout.
- Order history.
- Order details.
- Profile settings.

Seller:

- Seller dashboard.
- Product management.
- Create product.
- Edit product.
- Seller orders.
- Sales overview.

Admin:

- Admin dashboard.
- User management.
- Product management.
- Category management.
- Order management.
- Payment management.

Include:

- Loading states.
- Empty states.
- Error states.
- Form validation messages.
- Toast notifications.
- Confirmation dialogs.
- Responsive navigation and dashboards.

Use reusable components and maintain consistent styling.

## 12. API design

Use RESTful API conventions.

Organize routes by module.

Example:

```text
/api/auth
/api/users
/api/products
/api/categories
/api/cart
/api/orders
/api/payments
```

Implement:

- Appropriate HTTP methods.
- Correct status codes.
- Centralized error handling.
- Consistent response structure.
- Request validation.
- Authentication middleware.
- Role-based authorization.
- Ownership checks.

Support server-side search, filtering, sorting and pagination for product listings.

## 13. Environment variables

Create `.env.example` files.

Never commit actual `.env` files.

Document required environment variables, including:

- DATABASE_URL
- JWT_SECRET
- GOOGLE_CLIENT_ID
- GOOGLE_CLIENT_SECRET
- SSLCommerz store credentials
- SSLCommerz API URLs
- CLOUDINARY credentials
- FRONTEND_URL
- BACKEND_URL

Ensure frontend variables are exposed only when they are intentionally public.

## 14. Testing and quality assurance

Test the important business logic.

At minimum, verify:

- Registration and login.
- Google authentication.
- Invalid JWT rejection.
- Role-based access restrictions.
- Blocked-user restrictions.
- Product CRUD.
- Product ownership.
- Search and pagination.
- Cart operations.
- Stock validation.
- Payment verification.
- Duplicate payment callbacks.
- Order history ownership.
- Admin role management.

Add automated tests for critical backend functionality where practical.

Use Postman or another API testing tool for manual verification.

Run TypeScript checks, linting and production builds.

## 15. README documentation

Create a professional README covering:

- Project overview.
- Problem statement.
- Features.
- User roles.
- Technology stack.
- Monorepo structure.
- Installation instructions.
- Environment configuration.
- Database migration instructions.
- Development commands.
- API overview.
- Live frontend URL.
- Live backend URL.
- Admin, seller and customer test credentials.
- Authentication and token storage decisions.
- Payment integration explanation.
- One important design decision and why it was made.

Never put real production secrets in README.

## 16. Development workflow

Implement in these phases:

Phase 1: Monorepo initialization and tooling.

Phase 2: PostgreSQL and Prisma schema.

Phase 3: Backend architecture and authentication.

Phase 4: Role-based authorization and user management.

Phase 5: Product and category CRUD.

Phase 6: Frontend foundation and authentication.

Phase 7: Storefront and product management UI.

Phase 8: Shopping cart and checkout.

Phase 9: Payment gateway integration.

Phase 10: Dashboards and analytics.

Phase 11: Testing, security and bug fixing.

Phase 12: Deployment and documentation.

After each phase:

- Explain what was implemented.
- List files created or modified.
- Explain important functions and architectural decisions.
- Run relevant checks.
- Fix errors before proceeding.
- Identify anything still incomplete.

Do not silently skip requirements.

## 17. Final expectations

The finished application must satisfy every mandatory requirement of the hiring assessment.

Prioritize:

1. Correct functionality.
2. Security and authorization.
3. Database consistency.
4. Clean architecture.
5. Responsive UI.
6. Understandable code.
7. Proper documentation.

This is an educational and professional demonstration project. I must be able to explain the implementation during a technical interview.

Start by inspecting the workspace. Then propose the detailed implementation plan, initialize the monorepo and complete Phase 1 only.

Do not proceed to Phase 2 until Phase 1 has been verified and I have reviewed the implementation.
