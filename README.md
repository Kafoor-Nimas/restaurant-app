# SAVORÉ — Restaurant Web Application & Admin Catalog

A full-stack restaurant web application and live menu management system built with **Next.js (App Router)**, **TypeScript**, **MongoDB**, and **Cloudinary**.

**Live Demo:** [https://restaurant-app-five-lemon.vercel.app](https://restaurant-app-five-lemon.vercel.app)

---

## Screenshots

### Public Home

![SAVORÉ Public Home](./docs/screenshots/home.png)

### Public Menu

![SAVORÉ Public Menu](./docs/screenshots/menu.png)

### Admin Dashboard

![Admin Products Dashboard](./docs/screenshots/dashboard.png)

### Admin Categories

![Admin Edit Product Form](./docs/screenshots/admin-categories.png)

## Features

- **Public Menu Experience:** Browse dishes by category, view dish details, availability status, and featured highlights.
- **Admin Dashboard (`/admin`):** Protected admin panel to create, edit, and manage menu items and categories in real time.
- **Cloudinary Image Management:** Direct image uploads with preview and replacement support when adding or updating dishes.
- **Responsive UI:** Built with Tailwind CSS for mobile, tablet, and desktop viewports.

---

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **Database & ODM:** MongoDB, Mongoose
- **Media Storage:** Cloudinary
- **Deployment:** Vercel

---

## Project Structure

```text
├── app/
│   ├── admin/
│   │   └── products/       # Admin product listing, add, and edit routes
│   ├── api/
│   │   ├── products/       # Product CRUD API endpoints
│   │   └── upload/         # Cloudinary image upload endpoint
│   └── ...                 # Public storefront pages
├── components/
│   └── admin/              # ProductForm, ProductDetailsFields, ProductImageUploader
├── lib/
│   └── db.ts               # MongoDB connection helper
└── models/
    ├── Category.ts         # Category Mongoose schema
    └── Product.ts          # Product Mongoose schema
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone [https://github.com/Kafoor-Nimas/restaurant-app.git](https://github.com/)
cd restaurant-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory and add your credentials (adjust variable names to match your project):

```env
# Database
MONGODB_URI=your_mongodb_connection_string

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Authentication (Clerk / JWT)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
JWT_SECRET=your_jwt_secret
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

This project is deployed on **Vercel**. Pushing changes to the `main` branch automatically triggers a new production deployment. Ensure all required environment variables from `.env` are configured in your Vercel project settings.
Added
