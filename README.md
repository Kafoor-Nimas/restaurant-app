# SAVORÉ — Restaurant Web Application & Admin Catalog

A full-stack restaurant web application, guest ordering system, and live menu management platform built with **Next.js (App Router)**, **TypeScript**, **MongoDB**, **Cloudinary**, and **Nodemailer**.

**Live Demo:** [https://restaurant-app-five-lemon.vercel.app](https://restaurant-app-five-lemon.vercel.app)

---

## Screenshots

### Public Home

![SAVORÉ Public Home](./docs/screenshots/home2.png)

### Public Menu

![SAVORÉ Public Menu](./docs/screenshots/menu2.png)

### Admin Dashboard

![Admin Products Dashboard](./docs/screenshots/dashboard2.png)

### Admin Categories

![Admin Categories](./docs/screenshots/admin-categories2.png)

---

## Features

- **Public Menu Experience:** Browse dishes by category, view dish details, availability status, and featured highlights.
- **Shopping Cart & Guest Checkout (`/cart`, `/checkout`):** Persistent cart state with Cash on Delivery (COD) guest checkout—no account required.
- **Order Confirmation & Live Tracking (`/order/[id]`, `/order-tracking/[id]`):** Real-time 5-step order progress tracker (`Pending` → `Confirmed` → `Preparing` → `Out for Delivery` → `Delivered`).
- **Customer Order History (`/orders`):** Look up past and active orders by email (and optional phone), filter by status, sort by date, and reorder items directly into the cart.
- **Admin Dashboard (`/admin`):** Protected admin panel to create, edit, and manage menu items, categories, and customer orders in real time (`/admin/orders`, `/admin/orders/[id]`).
- **Email Notifications:** Automated order confirmation, admin alerts, and order status update emails powered by **Nodemailer**.
- **Cloudinary Image Management:** Direct image uploads with preview and replacement support when adding or updating dishes.
- **Responsive UI:** Built with Tailwind CSS for mobile, tablet, and desktop viewports.

---

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **Database & ODM:** MongoDB, Mongoose
- **Media Storage:** Cloudinary
- **Email:** Nodemailer (SMTP)
- **Authentication:** JWT
- **Deployment:** Vercel

---

## Project Structure

```text
├── app/
│   ├── (customer)/
│   │   ├── cart/                 # Shopping cart page
│   │   ├── checkout/             # Guest checkout page
│   │   ├── order/[id]/           # Order confirmation page
│   │   ├── order-tracking/[id]/  # Real-time 5-step order tracking
│   │   └── orders/               # Customer order history & lookup
│   ├── admin/
│   │   ├── categories/           # Admin category management
│   │   ├── orders/               # Admin orders list & detail views
│   │   └── products/             # Admin product listing, add, and edit routes
│   ├── api/
│   │   ├── orders/               # Order CRUD & guest lookup API endpoints
│   │   ├── products/             # Product CRUD API endpoints
│   │   └── upload/               # Cloudinary image upload endpoint
│   └── ...                       # Public storefront pages (home, menu, etc.)
├── components/
│   ├── admin/                    # AdminShell, ProductForm, order management UI
│   ├── my-orders/                # OrderCard, OrderFiltersBar, OrderProgressTracker
│   └── ...                       # Shared layout, menu, cart & tracking components
├── context/
│   └── CartContext.tsx           # Global shopping cart state
├── lib/
│   ├── currency.ts               # USD currency formatting helper
│   ├── db.ts                     # MongoDB connection helper
│   ├── mailer.ts                 # Nodemailer SMTP email templates & sender
│   └── orderMappers.ts           # Order DTO mappers
├── models/
│   ├── Category.ts               # Category Mongoose schema
│   ├── Order.ts                  # Order Mongoose schema
│   └── Product.ts                # Product Mongoose schema
└── types/
    └── myOrders.ts               # Shared TypeScript interfaces for orders
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone [https://github.com/Kafoor-Nimas/restaurant-app.git](https://github.com/Kafoor-Nimas/restaurant-app.git)
cd restaurant-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory and add your credentials:

```env
# Database
MONGODB_URI=your_mongodb_connection_string

# App URL (used for tracking & admin links inside emails)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Authentication
JWT_SECRET=your_jwt_secret

# Email (Nodemailer SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_16_char_app_password
ADMIN_NOTIFICATION_EMAIL=your_admin_email@gmail.com
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## Scripts

| Command         | Description                           |
| :-------------- | :------------------------------------ |
| `npm run dev`   | Starts the local development server   |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the compiled production server   |
| `npm run lint`  | Runs ESLint across the codebase       |

---

## Deployment

This project is deployed on **Vercel**. Pushing changes to the `main` branch automatically triggers a new production deployment. Ensure all required environment variables from `.env` are configured in your Vercel project settings (and set `NEXT_PUBLIC_APP_URL` to your live Vercel URL so email links point to production).
