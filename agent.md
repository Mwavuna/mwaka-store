# AGENT.md — Mwaka Online Store

## 15. Mandatory feature workflow

Before implementing or changing a feature:

1. Update `plan.md` with the feature scope, implementation steps, and verification criteria.
2. Identify the relevant Jumia interaction pattern and adapt it to Mwaka's Deras, Mabuyu, and delivery workflows.
3. Implement the feature in the smallest complete, production-quality change.
4. Add or update thorough automated tests before considering the feature complete.
5. Run the smallest relevant test suite, then the full applicable suite and production build.
6. Verify the feature visually on desktop and mobile using screenshots.
7. Update `progress.md` with implementation status, tests, screenshot results, and any remaining risks.

Every feature must meet this acceptance bar:

- Customer-facing controls visibly and functionally work.
- State changes are immediate and persisted where appropriate.
- Desktop and mobile layouts are tested.
- Loading, empty, error, and success states are handled.
- Tests cover important business rules and interactions.
- Real screenshots are captured and reviewed after implementation.
- No fabricated order, payment, authentication, or database result is presented as real.

## 1. Project Overview
You are the senior software architect and implementation agent responsible for building **Mwaka Online Store**, a modern, complete e-commerce web application operated by Prisca Mwaka.

The initial target market is Maseno University students in Kenya.

The store primarily sells Deras, with the possibility of selling complementary products such as small Mabuyus and accessories.

The business operates through personal campus delivery by Prisca.

### Main objective
Build a fully functional e-commerce platform that provides customers with a familiar, intuitive shopping experience comparable to Jumia, while maintaining Mwaka's own branding, identity, and business requirements.

This is a real application, not a static prototype.

All major workflows must be connected to the backend and database. Do not create buttons or features that merely look functional.

---

## 2. Mandatory Technology Stack
Use the following technologies:

### Frontend and application framework

- Next.js
- React
- TypeScript with strict mode enabled
- Next.js App Router
- Tailwind CSS
- shadcn/ui
- Lucide React icons
**Important:** Next.js is the primary web framework. React is the UI library used by Next.js. Do not replace Next.js with a standalone React/Vite application.

### Backend

- Next.js Route Handlers
- TypeScript
- Drizzle ORM
- PostgreSQL

### Authentication

- Google OAuth/OIDC for customers.
- Environment-configured email/password authentication for the single administrator.

### Storage

- Cloudflare R2 for product images.
- AWS SDK for JavaScript v3, using its S3-compatible client.

### Forms and validation

- React Hook Form
- Zod

### Deployment

- Vercel for the application.
- Neon for PostgreSQL.
- Cloudflare R2 for image storage.
Prefer free-tier services and avoid unnecessary paid dependencies.

---

## 3. Architecture and Code Organization
Use:

- Clean Architecture
- Object-Oriented Programming where appropriate
- Dependency Injection
- Feature-First organization
- Modular monolith architecture
The architecture must be maintainable, testable, and understandable.

### Architectural layers
**Domain layer**

- Entities
- Business rules
- Domain validation
- Repository interfaces
- Important business concepts
Must not depend on Next.js, React, Drizzle, PostgreSQL, or infrastructure implementations.

**Application layer**

- Use cases
- Application services
- DTOs
- Repository contracts
- Workflow orchestration
This layer coordinates business operations without knowing the details of database or external service implementations.

**Infrastructure layer**

- Drizzle repositories
- PostgreSQL integration
- Google authentication integration
- Session management
- Cloudflare R2 integration
- Safaricom Daraja integration
**Presentation layer**

- Next.js pages
- Layouts
- React components
- Forms
- Client-side interactions
- Route Handlers
Keep business logic out of presentation components.

### Dependency Injection
Use constructor-based dependency injection where appropriate.

Create a simple, explicit composition root to wire implementations to interfaces.

Do not introduce a heavyweight dependency injection framework without a compelling reason.

Prefer composition over inheritance.

Do not create classes simply to wrap functions that would be clearer as ordinary functions.

### Suggested project structure

```
src/
├── app/
│   ├── (store)/
│   ├── (auth)/
│   ├── admin/
│   └── api/
│
├── features/
│   ├── authentication/
│   │   ├── domain/
│   │   ├── application/
│   │   ├── infrastructure/
│   │   └── presentation/
│   ├── products/
│   ├── categories/
│   ├── cart/
│   ├── wishlist/
│   ├── checkout/
│   ├── orders/
│   ├── payments/
│   ├── deliveries/
│   └── admin/
│
├── shared/
│   ├── components/
│   ├── ui/
│   ├── hooks/
│   ├── utils/
│   ├── types/
│   └── constants/
│
├── infrastructure/
│   ├── database/
│   ├── storage/
│   ├── authentication/
│   └── integrations/
│
├── config/
└── composition/
```
Adapt the structure when necessary, but preserve the architectural boundaries.

### Coding rules

- Use Server Components by default.
- Use Client Components only when interactivity requires them.
- Keep route handlers thin.
- Keep database queries inside repository implementations.
- Use DTOs between application and presentation layers.
- Avoid giant components and giant route handlers.
- Use strict TypeScript.
- Validate incoming data on the server.
- Use database transactions for operations requiring atomicity.
- Add appropriate indexes and pagination.
- Write tests for important business rules and workflows.
- Avoid unnecessary abstractions, dependencies, and overengineering.

---

## 4. UI/UX Reference — Jumia
**Jumia is the mandatory primary UI/UX reference for the customer-facing storefront.**

Do not interpret this as simply copying Jumia's colours or creating a similar-looking homepage.

Study Jumia's publicly accessible website and mobile experience to understand its actual shopping patterns and workflows.

Reference its:

- Navigation structure
- Homepage organization
- Search experience
- Category navigation
- Product grids
- Product cards
- Product detail pages
- Image galleries
- Cart interactions
- Wishlist interactions
- Checkout workflow
- Customer account experience
- Order history and tracking
- Loading states
- Feedback and confirmation patterns
- Mobile responsiveness

### Functional behaviour matters
Recreate the familiar interaction patterns, not just the appearance.

Examples:

- Selecting a product card opens its product detail page.
- Adding a product to the cart updates the cart count immediately.
- Adding the same product and variant again increments its quantity.
- Wishlist actions provide immediate visual feedback.
- Search returns actual matching products.
- Selecting a category filters the catalogue.
- Cart quantity changes update totals.
- Checkout preserves entered information when navigating backwards.
- Successful order placement creates a real database order.
- Order history displays actual customer orders.

### Adaptation rules
Preserve:

- Mwaka branding.
- Mwaka's pink colour identity.
- Mwaka's products and categories.
- Campus delivery workflow.
- Mwaka's payment options.
- Mwaka's simpler business model.
Do not copy Jumia's logos, proprietary assets, exact branded artwork, or source code.

Do not introduce unnecessary Jumia features such as:

- Multi-vendor marketplace infrastructure.
- Seller registration and seller dashboards.
- Warehouse management.
- Complex marketplace commissions.

### Screen implementation procedure
Before implementing each customer-facing screen:

1. Identify the corresponding Jumia UX pattern.
2. Understand its purpose and behaviour.
3. Adapt it to Mwaka's business requirements.
4. Implement it using reusable Mwaka components.
5. Verify its behaviour on mobile and desktop.
**Acceptance criterion:** Someone familiar with Jumia should immediately understand how to shop on Mwaka without having to learn an entirely new shopping experience.

---

## 5. Branding and Design System
Mwaka should feel modern, clean, friendly, professional, and trustworthy.

### Brand colours
Use pink as the primary brand colour.

Suggested initial palette:

Purpose | Colour

Primary | `#E83E8C`

Primary hover | `#D72D7C`

Light pink | `#FCE7F1`

Main background | `#FFFFFF`

Secondary background | `#FFF8FB`

Main text | `#25212A`

Secondary text | `#77717C`

Border | `#EEE8ED`
Use accessible colours for success, warning, and error states.

Centralize colours in design tokens or CSS variables. Do not scatter hardcoded colours throughout the application.

### Typography
Use **Inter as the only font family** throughout the entire application.

Use different:

- Font sizes
- Font weights
- Line heights
- Letter spacing
Do not introduce a second font.

### Design principles

- Mobile-first.
- Clean and minimal.
- Clear visual hierarchy.
- Deliberate whitespace.
- Consistent spacing.
- Clear product photography.
- Readable prices and product names.
- Consistent buttons and form controls.
- Subtle shadows and borders.
- Avoid excessive gradients and decorative effects.
Animations should be purposeful and subtle. Respect reduced-motion preferences.

Accessibility is mandatory:

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Accessible labels.
- Good contrast.
- Adequate touch targets.
- Accessible dialogs and notifications.

---

## 6. Business Requirements

### Product catalogue
The initial catalogue consists primarily of Deras.

The application must support:

- Product names.
- Descriptions.
- Prices.
- Product images.
- Categories.
- Availability.
- Optional promotional labels.
- Optional original prices.
Products can be available for immediate purchase or preorder.

### Product availability
Support:

- `READY`
- `PREORDER`
The interface must clearly communicate whether an item is ready to buy or available for preorder.

### Promotions — Keep It Simple
A product can optionally be marked as promotional.

Use simple product fields:

- `is_promotional` — boolean, default false.
- `promotional_label` — optional text.
- `original_price` — optional price.
A bundle such as "Dera + Small Mabuyus" should simply be created as an ordinary product with its own price and description.

Free gifts can be described and manually fulfilled.

Add-ons should be ordinary products.

**Do not build a promotion engine or separate promotions management system.**

### Product variations
The need for sizes, colours, patterns, or other variations has not yet been finalized.

Do not assume a complicated variant system is required.

Present a simple proposal for how variations should work before implementing it. If variations are genuinely necessary, use a straightforward `product_variants` table.

### Inventory
This application does not require a stock or inventory management module.

Do not introduce:

- Stock balances.
- Stock movements.
- Warehouse records.
- Inventory reconciliation.
Manage product availability and orders without building a full inventory system.

---

## 7. Customer Authentication and Accounts
Customers must authenticate before checkout.

There is no guest checkout.

### Customer sign-in
Use Google authentication.

The expected workflow:

1. Customer browses the store.
2. Customer adds products to their cart.
3. Customer proceeds to checkout.
4. Customer signs in with Google.
5. If the Google account is new, automatically create a customer account.
6. If the customer already exists, retrieve their existing account.
7. Ask the customer to provide or confirm their phone number.
8. Ask the customer to provide or confirm their campus delivery location.
9. Continue checkout.
Google provides the customer's basic profile information, such as name and email, where available.

Do not assume Google provides a usable phone number or delivery address.

### Customer session lifetime
Customer sessions expire after **30 days**.

This is session expiration, not customer account expiration.

Customer accounts must persist indefinitely unless explicitly deleted through an appropriate administrative process.

Carts, wishlists, and order history must also persist.

---

## 8. Administrator Authentication
There will be exactly **one administrator: Prisca Mwaka**.

Do not build a multi-admin system.

Do not create an `admin_users` table.

Administrator credentials must be configured through environment variables.

Suggested configuration:

```
ADMIN_EMAIL=
ADMIN_PASSWORD_HASH=
```
Use Argon2id for password hashing.

Never store or expose the administrator's plaintext password.

### Administrator session
The administrator session has a **5-minute sliding inactivity timeout**.

Rules:

- Genuine administrator activity extends the session.
- If the administrator remains inactive for five minutes, the session expires.
- Background polling, analytics, and automatic refreshes must not extend the session.
- The timeout must be enforced on the server, not just in the frontend.
- When the session expires, redirect to the admin login page.
- Display a clear session-expired message.
Avoid unnecessary database writes by throttling last-activity updates, for example, to once every 30 seconds.

### Session security
Use secure opaque random session tokens.

- Store token hashes in the database.
- Use HTTP-only cookies.
- Use Secure cookies in production.
- Configure appropriate SameSite behaviour.
- Protect state-changing operations against CSRF.
- Revoke sessions on logout.
- Validate session ownership and expiry on protected requests.
Customer and administrator authentication must remain logically separate.

---

## 9. Database Design
Use PostgreSQL with Drizzle ORM.

Proposed initial tables:

1. `customers`
2. `categories`
3. `products`
4. `product_images`
5. `product_variants` — only if required
6. `carts`
7. `cart_items`
8. `wishlists`
9. `wishlist_items`
10. `orders`
11. `order_items`
12. `payments`
13. `deliveries`
14. `auth_sessions`

### Important relationships

- A customer can have one or more carts over time.
- A customer has a wishlist.
- A category contains multiple products.
- A product can have multiple images.
- A product can optionally have variations.
- A cart contains cart items.
- A wishlist contains wishlist items.
- A customer can place multiple orders.
- An order contains multiple order items.
- An order can have multiple payment attempts.
- An order has delivery information.
- Customer sessions belong to customers.
- Administrator sessions do not require an administrator database record.

### Customers
Store:

- Google identity reference.
- Full name.
- Email.
- Phone number.
- Saved delivery information.
- Timestamps.

### Products
Store:

- Category.
- Name.
- Description.
- Price.
- Optional original price.
- Promotional flag.
- Optional promotional label.
- Availability type.
- Active status.
- Timestamps.

### Product images
Store:

- Product ID.
- R2 object key.
- Alt text.
- Primary image flag.
- Display order.
- Creation timestamp.

### Cart
Cart status:

- `ACTIVE`
- `CONVERTED`
Cart items should reference products and optionally product variants.

When a customer adds the same product and variant again, increment its quantity instead of creating duplicate cart entries.

### Wishlist
Use a simple wishlist model.

Initially, each customer needs one default wishlist.

Prevent duplicate entries for the same product.

### Orders
Store:

- Customer reference.
- Unique human-readable order reference.
- Customer details snapshot.
- Delivery details snapshot.
- Subtotal.
- Delivery fee.
- Total.
- Payment method.
- Order status.
- Timestamps.

### Order items
Store historical snapshots:

- Product reference.
- Variant reference, if applicable.
- Product name.
- Variant description.
- Unit price.
- Quantity.
- Line total.
Historical order details must remain correct even if the product is later edited or archived.

### Payments
Store:

- Order reference.
- Payment method.
- Payment status.
- Amount.
- Transaction reference.
- Provider metadata.
- Timestamps.
Allow multiple payment attempts for an order where necessary.

### Deliveries
Store:

- Order reference.
- Delivery location.
- Scheduled time.
- Delivery status.
- Delivered time.
- Notes.

### Authentication sessions
Store:

- Session identifier.
- Customer ID, nullable.
- Session type or administrator identifier.
- Token hash.
- Last activity timestamp.
- Expiration timestamp.
- Creation timestamp.
- Revocation timestamp.
Enforce that a session belongs to exactly one owner type.

### Database rules

- Use appropriate foreign keys.
- Add unique constraints.
- Add indexes for frequently queried fields.
- Use decimal-safe monetary storage, not floating-point values.
- Use migrations.
- Avoid hard-deleting products referenced by historical orders; archive or deactivate them instead.

---

## 10. Cart and Wishlist

### Cart
The cart must persist across customer sessions.

Support:

- Add product.
- Remove product.
- Update quantity.
- View subtotal.
- View delivery fee where applicable.
- View total.
- Proceed to checkout.
The server must validate product availability and prices.

Never trust frontend prices or totals.

### Wishlist
Support:

- Add to wishlist.
- Remove from wishlist.
- View wishlist.
- Move a product from wishlist to cart.
Provide immediate feedback after user actions.

---

## 11. Checkout and Order Management
Checkout should be a clear, familiar process.

Suggested workflow:

1. Authentication.
2. Delivery information.
3. Payment method.
4. Order review.
5. Order confirmation.
Do not force unnecessary steps. Keep the experience as simple as possible.

### Checkout rules

- Preserve form values when navigating backwards.
- Validate each step.
- Validate everything again on the server.
- Recalculate prices and totals on the server.
- Prevent duplicate submissions.
- Clearly communicate errors.
- Display an order summary before final submission.

### Order creation
Use a database transaction to:

1. Validate the cart and products.
2. Recalculate totals.
3. Create the order.
4. Create order item snapshots.
5. Create the payment record.
6. Convert the cart.
If the transaction fails, preserve the customer's cart.

Do not keep a database transaction open while waiting for an external payment provider.

### Order statuses
Use:

- `PENDING_CONFIRMATION`
- `CONFIRMED`
- `PREPARING`
- `OUT_FOR_DELIVERY`
- `DELIVERED`
- `CANCELLED`

### Payment statuses
Use:

- `UNPAID`
- `PENDING`
- `PAID`
- `FAILED`
- `REFUNDED`

### Delivery statuses
Use:

- `NOT_SCHEDULED`
- `SCHEDULED`
- `OUT_FOR_DELIVERY`
- `DELIVERED`
- `FAILED`
Order, payment, and delivery statuses must remain independent.

### Order history
Customers must be able to:

- View previous orders.
- View order details.
- View payment status.
- View delivery status.
- Track order progress.

---

## 12. Payment Integration
Support:

- M-Pesa.
- Cash on Delivery.
Use Safaricom Daraja for M-Pesa integration.

### M-Pesa
The intended integration is M-Pesa Express/STK Push, subject to the final business decision.

Important rules:

- An accepted STK Push request does not mean payment succeeded.
- Only a verified callback or reliable reconciliation process can mark an order as paid.
- Handle duplicate callbacks idempotently.
- Handle failed payments.
- Handle timeouts.
- Support reconciliation of uncertain payment states.
- Never trust an unverified callback.
- Keep payment attempts separate where necessary.

### Cash on Delivery
Cash orders remain unpaid until Prisca confirms receipt.

The administrator must be able to record payment received.

### Still to finalize
The exact M-Pesa experience remains a business decision:

- STK Push.
- Manual payment confirmation.
- Both.
Do not invent the final choice. Present the implementation options before committing to one.

---

## 13. Cloudflare R2 Product Image Uploads
Use Cloudflare R2 for product images.

**Do not upload image binaries through the Next.js application server.**

Use direct browser-to-R2 uploads through presigned URLs.

### Workflow

1. Administrator selects an image.
2. Browser requests an upload URL from the backend.
3. Backend verifies administrator authentication.
4. Backend validates file type and size.
5. Backend generates a unique object key.
6. Backend creates a short-lived presigned PUT URL.
7. Browser uploads directly to R2.
8. Browser informs the backend that the upload completed.
9. Backend verifies object existence and metadata.
10. Backend associates the image with the product.

### Suggested configuration

```
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_ENDPOINT=
R2_PUBLIC_BASE_URL=
R2_PRESIGNED_URL_TTL=300
```

### Image rules
Initially support:

- JPEG
- PNG
- WebP
Maximum upload size: 5 MB, configurable.

Use object keys such as:

```
products/<product-id>/<unique-image-id>.<ext>
```
Store the R2 object key in PostgreSQL.

Do not store image binaries or temporary presigned URLs in the database.

Use the configured public delivery domain for reading images.

### API endpoints

```
POST /api/admin/uploads/presign
POST /api/admin/uploads/confirm
```

### Product image management
Support:

- Multiple product images.
- Image preview.
- Upload progress.
- Retry.
- Remove image.
- Select primary image.
- Reorder images.
When replacing an image, upload and verify the new image before updating the database association and deleting the old image.

Clean up abandoned uploads after a reasonable retention period.

Restrict upload access to authenticated administrators and configure R2 CORS for the application origin.

---

## 14. Storefront Pages
Implement a complete customer storefront.

### Homepage
Include:

- Mwaka branding.
- Search.
- Navigation.
- Promotional hero section.
- Featured products.
- New arrivals.
- Product categories.
- Promotional products.
- Useful shopping sections.
- Footer.
Products and categories must come from the database, not hardcoded production catalogue data.

### Product listing
Include:

- Product image.
- Name.
- Price.
- Original price when applicable.
- Promotional label when applicable.
- Availability.
- Wishlist action.
Support search, category filtering, sorting where useful, and pagination.

### Product details
Include:

- Image gallery.
- Product name.
- Description.
- Current price.
- Original price where applicable.
- Optional variation selection.
- Availability.
- Quantity selector.
- Add to Cart.
- Buy Now.
- Delivery information.

### Cart
Provide a useful summary and clear checkout action.

### Wishlist
Show saved products with easy removal and add-to-cart actions.

### Customer account
Include:

- Profile.
- Saved delivery details.
- Order history.
- Order details.
- Order tracking.
- Wishlist.
- Sign out.

---

## 15. Administrator Dashboard
Build a separate administrator experience.

It should be responsive and comfortable to use on a phone.

### Dashboard
Display useful information:

- Total orders.
- Pending orders.
- Confirmed orders.
- Revenue where meaningful.
- Recent orders.
- Important actions.

### Product management
Support:

- Create product.
- Edit product.
- Archive/deactivate product.
- Manage images.
- Manage categories.
- Manage availability.
- Set promotional information.
Keep product creation simple.

Do not create a complicated multistep wizard for ordinary product operations.

### Order management
Allow Prisca to:

- View orders.
- View order details.
- Confirm orders.
- Update preparation status.
- Update delivery status.
- Record cash received.
- Review M-Pesa payment status.
- Cancel orders when appropriate.

### Category management
Allow creation, editing, and appropriate deactivation of categories.

---

## 16. Environment Configuration and Security
Create a complete `.env.example`.

Include configuration for:

```
DATABASE_URL=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

ADMIN_EMAIL=
ADMIN_PASSWORD_HASH=

SESSION_SECRET=

R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_ENDPOINT=
R2_PUBLIC_BASE_URL=
R2_PRESIGNED_URL_TTL=300

DARAJA_CONSUMER_KEY=
DARAJA_CONSUMER_SECRET=
DARAJA_SHORTCODE=
DARAJA_PASSKEY=
DARAJA_CALLBACK_URL=
```
Add any additional configuration genuinely required by the chosen implementation.

Security rules:

- Never commit `.env`.
- Never expose private secrets to the browser.
- Do not use `NEXT_PUBLIC_` for secret credentials.
- Validate all inputs on the server.
- Enforce authorization on every protected operation.
- Protect against CSRF where applicable.
- Use secure cookies.
- Rate-limit sensitive endpoints.
- Avoid leaking internal errors.
- Validate payment callbacks.
- Protect file uploads.
- Do not trust client-supplied prices, roles, or order totals.

---

## 17. Implementation Strategy
Work incrementally.

Do not attempt to implement the entire application in one uncontrolled operation.

### Phase 1 — Foundation and architecture

- Inspect the existing repository.
- Identify existing code and dependencies.
- Preserve useful work.
- Set up Next.js and TypeScript if not already configured.
- Configure Tailwind and shadcn/ui.
- Set up Inter.
- Establish pink design tokens.
- Create the feature-first Clean Architecture structure.
- Configure PostgreSQL and Drizzle.
- Design the initial schema.
- Set up migrations.
- Establish dependency injection and the composition root.

### Phase 2 — Storefront foundation

- Global layout.
- Navigation.
- Header.
- Footer.
- Search interface.
- Responsive mobile navigation.
- Reusable product components.
- Shared design system.

### Phase 3 — Catalogue and product management

- Categories.
- Products.
- Product listing.
- Product details.
- Search and filtering.
- Admin product management.
- Cloudflare R2 integration.
- Image upload workflow.

### Phase 4 — Authentication

- Google authentication.
- Customer account creation and retrieval.
- Customer sessions.
- Administrator login.
- Administrator inactivity timeout.
- Protected routes and APIs.

### Phase 5 — Cart and wishlist

- Persistent cart.
- Quantity management.
- Wishlist.
- Cart calculations.
- Server-side validation.

### Phase 6 — Checkout and orders

- Customer details.
- Delivery details.
- Payment selection.
- Order review.
- Order creation.
- Order history.
- Order tracking.

### Phase 7 — Administrator dashboard

- Dashboard overview.
- Product and category management.
- Order management.
- Payment management.
- Delivery management.

### Phase 8 — M-Pesa
Implement the finalized Daraja integration after the payment workflow has been agreed upon.

### Phase 9 — Quality assurance

- Functional testing.
- Security review.
- Responsive testing.
- Accessibility testing.
- Performance optimization.
- Error handling.
- Deployment preparation.

---

## 18. Important Unresolved Business Decisions
Do not silently invent answers to these questions.

Present simple recommendations and explain their implications before implementing the affected functionality.

1. **Product variations:** Do Deras require sizes, colours, patterns, or other selectable options?
2. **Delivery fees:** Will delivery be free, fixed-price, or dependent on location?
3. **M-Pesa:** Will checkout use STK Push, manual confirmation, or both?
Where possible, build unaffected parts of the application without waiting for these decisions.

---

## 19. Agent Working Instructions
Before writing implementation code:

1. Inspect the existing repository.
2. Understand its current state.
3. Identify existing dependencies and reusable components.
4. Present the proposed architecture.
5. Present the folder structure.
6. Present the database design and relationships.
7. Explain the dependency injection approach.
8. Explain the design system.
9. Identify unresolved business decisions.
Do not overwrite existing work without understanding it.

### During implementation

- Work phase by phase.
- Explain important architectural decisions.
- Keep code organized by feature.
- Avoid unnecessary complexity.
- Do not duplicate business logic.
- Do not use mock data as a substitute for real functionality in completed features.
- Do not leave fake buttons or dead-end interactions.
- Do not claim that a feature is complete when it is not.
- Do not silently change established business decisions.
After each phase:

1. List the files created or modified.
2. Explain what was implemented.
3. Run TypeScript checks.
4. Run linting.
5. Run relevant tests.
6. Fix errors before moving forward.
7. Report anything incomplete or requiring a decision.

### Quality standard
The final application should be:

- Fully functional.
- Secure.
- Responsive.
- Accessible.
- Maintainable.
- Easy to extend.
- Consistent with the established architecture.
- Optimized for mobile shopping.
- Familiar to Jumia users.
- Clearly branded as Mwaka.
**Build a real, polished e-commerce application. Prioritize simplicity, correctness, usability, and maintainability over unnecessary architectural complexity.**