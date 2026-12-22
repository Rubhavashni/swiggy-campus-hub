# Swiggy Campus Hub
Swiggy Campus Hub prototype by Team LMR — CravePools, BudgetBite, AI Concierge (MCP) &amp; OrderSure for Food for Thought 2.0.

Team LMR — Rubhavashni LR & Muthamil E  
K Ramakrishnan College of Engineering (KRCE)  
Submitted for Swiggy Food for Thought Challenge 2.0

> Save More. Eat Better. Order with Confidence.

---

## Overview

Swiggy Campus Hub is a concept and interactive web prototype for a dedicated student tab inside Swiggy. It combines four connected features to address high delivery fees, unpredictable student budgets, and missing-item frustrations on campus:

1. CravePools — Scheduled hostel group ordering (`1:00 PM Lunch`, `8:30 PM Dinner`, `11:30 PM Night Crave`) with a shared gate drop point, individual UPI split links, and a proposed ₹0 delivery fee for eligible pooled orders.
2. BudgetBite — Fixed-price weekly and monthly student meal passes (~₹99–₹120/meal) for predictable daily spending without surprise surge charges.
3. Swiggy AI Concierge (Simulated MCP) — Natural-language cart builder that simulates Swiggy MCP tool calls to recommend budget-friendly group meals, apply eligible passes/coupons, and generate split carts.
4. OrderSure — Every Item Matters. Every Order Counts. Built-in missing-item protection with 1-tap reporting, photo evidence upload, choice of Instant Refund or Priority Redelivery, and a live Complaint ID status tracker (`Reported → Verified → Resolved`).

---

## Prototype Features

- Authentication Flow: Split-screen Login / Register with `localStorage` persistence, a One-Click Demo Login (Block A) button, and Logout.
- 5-Page Navigation: Home, CravePools, BudgetBite, AI Concierge, and OrderSure.
- Hostel Block Sync: Switching between `Block A`, `Block B`, and `Girls Hostel` updates drop zones across the app in real time.
- Interactive Cart Drawer: Slide-out cart with live item count, total calculation, and simulated UPI split checkout.

---

## Project Structure

swiggy-campus-hub/
├── index.html   # Page structure & 5-page layout
├── style.css    # Responsive Swiggy-inspired styling
├── script.js    # Auth, routing, pool/cart state, MCP simulation & OrderSure tracker
└── README.md    # Project documentation

---

## How to Run Locally

1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser (e.g., Google Chrome).
3. Click One-Click Demo Login (Block A), enter any email and password, or register a new student account.

(Note: This prototype uses sample data and simulated API/MCP calls for demonstration purposes. An internet connection is recommended so external food images load properly.)

---

## Usage Notice

Created as a prototype submission for the Swiggy Food for Thought Challenge 2.0. Per competition guidelines, this material should not be showcased or promoted publicly without prior approval from Swiggy.
