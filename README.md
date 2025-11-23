# React E-Commerce App

A simple and clean e-commerce application built using **React**, **Redux Toolkit**, **Bootstrap**, and **Bootstrap Icons**.  
The app allows users to browse products, view product details, add items to a cart, and manage quantities through a responsive UI.

---

## Features

### Product Listing

- Displays all products with image, title, and price.
- Each product includes buttons to **view details**.

### Product Details Page

- Shows a larger product image with full details.
- Includes price, rating, and description.
- Includes buttons to **Add to cart**.

### Shopping Cart

- Shows all added items with:
  - product image
  - title
  - quantity
  - price per item
  - total per item
- Option to delete items from the cart.
- Automatically calculates:
  - **Total items**
  - **Total price**

### Language Settings

- Simple language switching using React **Context**.

### Register Page

- Clean form with validation for:
  - email
  - name
  - username
  - password
  - confirm password

---

## Technologies Used

- **React** – UI components
- **React Router** – page routing
- **Redux Toolkit** – global cart state management
- **Bootstrap 5** – layout & styling
- **Bootstrap Icons** – icons for better UI
- **Context API** – language switching
- **Vite** – fast React development environment

---

## How to run the project

### 1. Install dependencies:

    npm install

### 2. Run the development server:

    npm run dev

### 3. Open the app:

Usually:

    http://localhost:5173

## Things you can test manually

- Add products to the cart from the product page.
- Go to `/cart`:
  - Remove items
  - Check total price updates
  - See total items update
- Open a product details page and click "Add to Cart".
- Change the language from the Settings page.
- Try using the Register form:
  - Submit empty → see validation errors
  - Submit valid info → form resets correctly
