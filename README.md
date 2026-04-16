# Munamii Cakery

Munamii Cakery is a responsive frontend React project developed as part of a web development assignment. It presents a modern bakery website with pages for Home, About, Products, and Contact, using React Router, reusable components, Hooks, and a clean responsive layout.

## Overview

This project was created to represent a small bakery business with a more formal and professional online presence. The website focuses on presenting cupcakes and wedding cakes in a simple, elegant, and user-friendly way.

The goal of the project was not only to build a visually appealing website, but also to practice important frontend development concepts such as component-based structure, routing, props, state management, responsive design, and deployment.

## Features

- Responsive design for desktop and mobile devices
- Multi-page navigation with React Router
- Shared Navbar and Footer across all pages
- Home, About, Products, and Contact pages
- Product filtering by category using React Hooks
- Reusable product card component
- Local image handling for hero, about, and product images
- Simple contact form with controlled inputs
- Custom 404 Not Found page
- Deployed with GitHub Pages

## Pages Included

### Home

- Hero section
- Featured cupcakes section
- About preview section

### About

- Bakery introduction
- Business story and experience
- Supporting image section

### Products

- Cupcakes category
- Wedding cakes category
- Filter buttons for product categories
- Product cards with image, title, and price

### Contact

- Contact information
- Opening hours
- Order information
- Contact form with controlled inputs

## Technologies Used

- React
- Vite
- React Router DOM
- JavaScript
- HTML5
- CSS3
- Git and GitHub
- GitHub Pages

## Why Vite + React?

This project was developed with **Vite + React** to ensure a fast, modern, and efficient frontend workflow.

**React** was used for its component-based structure, which makes the code more reusable, organized, and easier to maintain.

**Vite** was chosen because it provides:

- faster startup during development
- quick updates with Hot Module Replacement
- simple configuration
- optimized production builds

Together, Vite and React provided a clean and practical setup for building a responsive multi-page frontend project.

## React Concepts Practiced

This project was also built to practice important React topics from training and coursework, including:

- Functional components
- Props
- `useState` Hook
- React Router
- Component reusability
- Data-driven rendering with `map()`
- Local asset imports
- Basic project structure in React

## Project Structure

```bash
src/
  assets/
    images/
  components/
    Navbar.jsx
    Footer.jsx
    ProductCard.jsx
  data/
    products.js
  pages/
    Home.jsx
    About.jsx
    Products.jsx
    Contact.jsx
    NotFound.jsx
  App.jsx
  main.jsx
  index.css



Installation and Setup
Clone the repository:
git clone https://github.com/osmanosmani/cakery-project.git
Navigate into the project folder:
cd cakery-project
Install dependencies:
npm install
Start the development server:
npm run dev
Open the local development link shown in the terminal.
Build for Production

To create a production build, run:

npm run build
Live Demo

Project URL:

https://osmanosmani.github.io/cakery-project/

Future Improvements

Some features that could be added in the future:

Add unique images for every product card
Add a real contact form with email service integration
Add a newsletter subscription section
Add animations for page transitions and cards
Add a search function for products
Add product details page for each cake
Improve accessibility with more ARIA support
Add dark/light mode
Add backend integration for real orders
Add CMS or admin panel for product management
Challenges and Solutions
Challenge 1: Routing on GitHub Pages

Because the project was deployed inside a GitHub repository path, React Router needed the correct basename configuration.

Solution:
Configured BrowserRouter with the correct repository base path.

Challenge 2: Product image sizing

Some product images had different proportions and did not fit nicely inside the cards.

Solution:
Adjusted the CSS using object-fit, fixed height containers, and better alignment for a more consistent layout.

Challenge 3: Keeping the project simple but professional

The project needed to follow assignment requirements while also looking polished.

Solution:
Used a clean component structure, simple design choices, reusable code, and responsive layout improvements.

Learning Outcomes

Through this project, I practiced:

Building a complete React frontend project from scratch
Organizing code into reusable components
Working with routes and page navigation
Managing UI state with Hooks
Creating a responsive user interface
Importing and displaying local assets
Preparing and deploying a React project online
Improving code structure and presentation for GitHub
Notes

This project was created for educational purposes as part of frontend training and assignment work. Images are used for learning and presentation purposes only.

Author

Developed by Osman Osmani
```
