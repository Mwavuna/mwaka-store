# Mwaka Store Implementation Plan

## Current state

- A responsive Vite/React storefront prototype is present.
- The active catalogue is focused on Deras and Mabuyu.
- Search, category filtering, product details, cart, wishlist, account, and checkout UI flows exist.
- Cart and wishlist state persist in local storage.
- The prototype does not yet have Next.js, a database, server route handlers, authentication, R2 storage, or real payment processing.

## Required migration and implementation

## Completed work: Phase 1 foundation

### Scope

- Migrated the app runtime from Vite to Next.js App Router.
- Kept the existing storefront available as the initial `/` page.
- Enabled strict TypeScript for Next.js application files.
- Configured Tailwind CSS and shadcn/ui conventions.
- Preserved existing Mwaka branding and responsive styles.

### Delivered

- Installed Next.js 16, TypeScript, Tailwind CSS 4, PostCSS, Vitest, and React Testing Library.
- Added App Router layout/page, metadata, theme tokens, and shadcn/ui configuration.
- Moved global CSS imports to the root layout.
- Removed Vite app entry points and scripts; Vitest remains the unit/UI test runner.
- Kept current cart and wishlist localStorage keys while fixing SSR hydration mismatches.
- Added tests for catalogue rendering, search, cart increments, wishlist, and persisted-state hydration.

### Acceptance criteria

- `npm run dev` starts the Next.js app on port 3000.
- Production build, lint, type-check, and all 5 tests pass.
- The homepage retains Deras and Mabuyu content and key interactions.
- Desktop (1440px) and mobile (390px) browser screenshots were reviewed.
- Browser smoke check opened product details; no page errors occurred after fixing hydration.
- Existing user cart and wishlist local storage keys remain compatible.

The workspace is not a Git repository, so the migration was made in place rather than on a feature branch. The current storefront still uses hardcoded prototype catalogue data and is not production-ready.

## Completed work: Phase 2a core database schema

### Scope

- Add Drizzle ORM and a PostgreSQL driver.
- Define core commerce schema with safe foreign keys, uniqueness, indexes, and decimal-safe money.
- Apply the initial migration to the user's existing empty local database and verify the resulting schema.
- Keep optional Dera variant modeling out until the size/colour decision is confirmed.

### Delivered and verified

- Drizzle schema contains 14 tables: customers, addresses, categories, products, images, carts, wishlists, orders, order items, payments, deliveries, and auth sessions.
- Exact `numeric(12,2)` KSh amounts; foreign keys, unique constraints, indexes, status enums, and snapshots are in place.
- The initial migration was applied to the local `mwaka-store` database.
- PostgreSQL confirms all 14 tables exist and the product price column is numeric(12,2).
- `DATABASE_URL` is required for application database access; no credentials are committed or printed.
- Eight tests, lint, type-check, production build, migration check, and full `npm audit` pass.
- No storefront UI changed; mobile screenshot was recaptured after migration.
- A targeted esbuild override resolved the dev-tool advisory; audit reports zero vulnerabilities.

The local PostgreSQL service does not support TLS; SSL was disabled only for its localhost connection, as approved. Rotate the database password that was shared in chat and update the ignored local `.env` file.

### Next: Phase 2b data access

- Add domain/application product and category read models and repository contracts.
- Implement Drizzle repositories and composition wiring.
- Replace hardcoded storefront catalogue with database-backed reads.
- Add seed data only after Prisca provides genuine product names, prices, descriptions, availability, and photos.
- Add integration tests against the local PostgreSQL database.

## Production delivery strategy

### 0. Confirm the build approach

- Replace the Vite prototype with a Next.js App Router application.
- Preserve reusable design decisions and interaction patterns, not prototype-only hardcoded data.
- Use strict TypeScript from the start.
- Use Neon PostgreSQL, Drizzle ORM, Cloudflare R2, Google OAuth, and Safaricom Daraja.
- Deploy the application and preview environments through Vercel.

### 1. Establish the implementation baseline

1. Establish a clean Next.js TypeScript baseline. (Completed in place; workspace is not a Git repository.)
2. Install and configure Next.js, Tailwind CSS, shadcn/ui conventions, TypeScript, and UI test tooling. (Completed.)
3. Move reusable Mwaka design tokens and layouts into shared UI components.
4. Define feature-first Clean Architecture structure.
5. Add `.env.example`, environment validation, and secure session configuration.

**Exit criteria**

- The app starts locally with Next.js.
- TypeScript, lint, unit tests, and production build pass.
- No secrets are committed.
- The prototype is not silently replaced without a catalog and workflow map.

### 2. Build the database foundation

- Add customers, categories, products, product images, cart items, wishlists, orders, order items, payments, deliveries, and sessions.
- Seed only initial Deras and Mabuyu sample data for development.
- Add migrations, indexes, constraints, and timestamp fields.
- Add repository interfaces and Drizzle implementations behind application use cases.
- Keep prices and order totals server-calculated and never trust client totals.

**Exit criteria**

- Migrations run cleanly on a fresh database.
- Seed and reset workflows are reproducible.
- Repository tests cover CRUD and relationship constraints.
- Database access is isolated from presentation components.

### 3. Rebuild the storefront shell

- Build Mwaka's global layout, header, search, categories, footer, mobile bottom navigation, loading states, and error states.
- Build database-backed homepage sections for Deras, Mabuyu, promotions, and new arrivals.
- Build category/listing pages with search, sorting, filtering, pagination, and consistent product cards.
- Build product detail pages with galleries, description, price, readiness/preorder status, quantity, wishlist, Add to Cart, and Buy Now.
- Use Server Components for reads and Client Components only for interactive behavior.

**Exit criteria**

- Every visible control performs a real operation.
- Search and filtering return meaningful database results.
- Desktop and mobile screenshots match the agreed Mwaka/Jumia-familiar conventions.
- Automated interaction tests cover navigation, search, filtering, and product detail behavior.

### 4. Implement persistent commerce state

- Implement server-validated cart operations.
- Support merging guest cart state after customer sign-in.
- Increment quantity for the same product and variant.
- Implement wishlist persistence and immediate feedback.
- Centralize cart totals, availability, and delivery fee calculation in the application layer.

**Exit criteria**

- Cart and wishlist survive reload and sign-in.
- Same-item quantities merge correctly.
- Out-of-stock or unavailable products cannot be added through direct API calls.
- Unit tests cover quantity, totals, variants, and invalid requests.

### 5. Implement authentication

- Integrate Google OIDC for customers.
- Store customer profiles and delivery details.
- Implement secure session cookies and sign-out.
- Use environment-authenticated email/password for the one administrator.
- Protect customer and administrator routes and APIs with server-side authorization.

**Exit criteria**

- Customer and administrator permission boundaries are tested.
- Sessions expire and are invalidated correctly.
- Protected pages cannot be reached through direct URLs or API calls.
- Password and OAuth secrets remain server-only.

### 6. Implement checkout and order management

- Build delivery information and saved-address support.
- Build payment selection and order review.
- Create orders inside a database transaction.
- Store line items and totals from server data.
- Support COD and an agreed M-Pesa workflow.
- Build order history, order details, and tracking.
- Add idempotent status and payment update operations.

**Exit criteria**

- An order cannot be created for a cart that is stale or invalid.
- Payment callback and reconciliation paths are verified.
- Duplicate callbacks cannot double-charge or update an order twice.
- Cash-on-delivery and M-Pesa statuses remain distinct.
- End-to-end tests cover checkout to order confirmation.

### 7. Build R2 and product administration

- Generate signed upload URLs for approved administrators.
- Validate file type, size, dimensions, and upload ownership.
- Store R2 object keys and public URLs safely.
- Support product creation, editing, archiving, categories, availability, promotion labels, and image management.
- Build the responsive administrator dashboard for orders, payments, deliveries, products, and categories.

**Exit criteria**

- An administrator can manage the complete catalogue and order workflow on mobile.
- Direct object deletion and product archive behavior are tested.
- Uploaded images render in all storefront views.
- Screenshots verify dashboard usability on desktop and phone sizes.

### 8. Add M-Pesa and reconciliation

- Implement M-Pesa Express/STK Push only after a business decision is recorded.
- If STK Push is selected, store the attempt before initiating it.
- Verify callbacks cryptographically or through trusted Safaricom response reconciliation.
- Record callback metadata and reconcile uncertain or timed-out transactions.
- Support manual payment confirmation or manual M-Pesa confirmation only if explicitly approved.
- Support administrator cash-received recording for COD.

**Exit criteria**

- Verified success marks an order paid exactly once.
- Failed, cancelled, expired, and uncertain attempts have clear statuses.
- Callback replay and duplicate Merchant Request IDs are safe.
- Refund, reversal, or cancellation behavior is documented before launch.

### 9. Complete quality and security work

- Add unit tests for domain rules and totals.
- Add integration tests for repositories and route handlers.
- Add end-to-end tests for search, cart, wishlist, checkout, account, and admin workflows.
- Run desktop and mobile screenshot verification after every feature.
- Run accessibility, security, and performance checks.
- Test callback delivery, database failures, payment delays, duplicate submissions, and invalid inputs.
- Configure structured logging and explicit operational error reporting.

**Exit criteria**

- Full test suite passes.
- Production build passes.
- Core pages pass accessibility checks.
- Desktop and mobile screenshots are reviewed and stored with evidence.
- Critical vulnerabilities and secrets are remediated.

### 10. Deployment to production

- Create Neon production database and run migrations.
- Create Vercel application and preview environments.
- Create and configure Cloudflare R2 with a public or CDN delivery strategy.
- Configure Google OAuth callback URLs.
- Configure Daraja sandbox first, then production credentials.
- Configure callbacks using the production HTTPS domain.
- Set up custom domain, HTTPS, redirects, and cache behavior.
- Add database backup and recovery verification.
- Run smoke tests against production data with safe test records.
- Obtain final owner sign-off before opening checkout to the public.

**Exit criteria**

- Production deployment is healthy.
- Search, cart, account, checkout, order tracking, uploads, and admin workflows pass smoke tests.
- Payment sandbox or production test procedures are documented.
- Monitoring and rollback procedures are ready.

## Recommended business decisions

These recommendations should be confirmed before implementation:

1. **Dera variants:** Use a small optional `product_variants` model for size and colour where each Dera genuinely differs. Mabuyu can use ordinary pack-size variants or simple products, not a complex promotion engine.
2. **Delivery fees:** Start with a fixed Nairobi delivery fee plus a free-delivery threshold, shown clearly before payment. Use a server-side location/delivery-zone field after real customer demand is known.
3. **M-Pesa:** Implement STK Push for the primary payment method and COD as a fallback. Add manual M-Pesa confirmation only if Daraja or customer operations require it.
4. **Initial catalogue:** Keep Deras primary, Mabuyus secondary, and bundles as ordinary products.
5. **Preorders:** Record `READY` or `PREORDER` availability and prevent ordinary quantity assumptions beyond the availability display.

## Screenshot evidence policy

For each feature, capture and review:

- Desktop homepage or changed screen.
- Mobile homepage or changed screen.
- Loading state.
- Empty state.
- Success state.
- Validation/error state.
- Relevant modal or drawer state.
- Checkout or admin state affected by the feature.

Store screenshots outside source or in an explicitly designated test-artifacts directory; do not commit personal customer data or credentials.

### Phase 1: Next.js foundation

- Replace Vite with Next.js App Router.
- Enable strict TypeScript.
- Configure Tailwind CSS and shadcn/ui.
- Establish feature-first folders and clean architecture boundaries.
- Add environment configuration and local developer setup.

### Phase 2: Data and domain

- Configure PostgreSQL and Drizzle.
- Implement product, category, cart, wishlist, checkout, order, customer, payment, and delivery models.
- Create migrations and seed data for Deras and Mabuyu.
- Implement repository contracts and concrete database repositories.
- Use transactions for cart-to-order and payment-sensitive operations.

### Phase 3: Customer workflows

- Implement Jumia-familiar responsive navigation and search.
- Build product listing, filters, detail pages, variants, galleries, and wishlist.
- Build persistent cart, quantity management, checkout, and order confirmation.
- Add Google customer authentication.
- Add order history and order tracking.

### Phase 4: Business operations

- Implement the single-administrator environment-authenticated dashboard.
- Add product and category management.
- Add R2 image uploads.
- Integrate Safaricom Daraja for real mobile payments.
- Implement order fulfilment, delivery status, and personal delivery records.

### Phase 5: Quality and deployment

- Add unit, integration, and end-to-end tests.
- Run desktop and mobile visual verification after every feature.
- Configure accessibility, loading, empty, error, and SEO states.
- Prepare Vercel, Neon, and Cloudflare R2 deployment configuration.

## Verification checklist for every feature

- Requirements traced to implementation.
- Automated tests pass.
- Production build passes.
- Desktop screenshot reviewed.
- Mobile screenshot reviewed.
- Cart, wishlist, navigation, and forms preserve state correctly.
- No unrelated prototype or mock behaviour remains.
