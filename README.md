# MyShop - E-Commerce Frontend Application

A responsive, feature-rich e-commerce web application built entirely with vanilla web technologies. This project simulates a complete user shopping journey, from authentication to product browsing, cart management, and payment processing.

## 📖 Project Overview

MyShop is designed to demonstrate complex frontend state management, API integration, and dynamic DOM manipulation. It uses `localStorage` as a mock database for user authentication and cart persistence, fetching real-time product data from an external API, and integrating a third-party payment gateway for a realistic checkout experience.

## ✨ Key Features

* **User Authentication Flow:** * Sign Up and Login functionality.
  * Route guarding to protect the Shop, Cart, and Profile pages from unauthenticated users.
  * Persistent user sessions using `localStorage`.
* **Dynamic Product Catalog:** * Fetches and renders product data dynamically from the FakeStore API.
  * Clean, responsive CSS Grid layout with uniform image scaling.
* **Advanced Multi-Layered Filtering:**
  * Real-time text search.
  * Category tabs (Men's, Women's, Jewellery, Electronics).
  * Sidebar filters for Colors, Sizes, Price Ranges, and a Rating slider.
* **Cart Management:**
  * Add products to cart from the shop page.
  * View cart with dynamic quantity calculation and total pricing.
  * Remove items safely without breaking the checkout flow.
* **Payment Integration:**
  * Fully integrated with the Razorpay Payment Gateway (Test Mode).
  * Automatically calculates the final total, passes it to the payment modal, and clears the cart only upon a successful transaction.
* **User Profile:**
  * View and edit first/last name.
  * Secure password update form with old/new password validation.

## 🛠 Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
* **APIs & Libraries:** * [FakeStoreAPI](https://fakestoreapi.com/) (Product Data)
  * [Razorpay Checkout JS](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/) (Payment Gateway)

