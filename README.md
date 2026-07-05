# TaskFlow Pro

TaskFlow Pro is a sleek, modern, and high-performance task management dashboard built with pure HTML, vanilla CSS, and vanilla JavaScript. It uses a stateful in-memory cache architecture to optimize `localStorage` performance and performs surgical, element-level DOM rendering to keep the user interface fast and fluid.

## Features

- **Surgical DOM Updates**: Adding or removing projects, lists, or tasks updates only the specific elements affected in the document tree, eliminating full-page flashes.
- **Stateful In-Memory Caching**: All query operations read instantly from an in-memory cache, writing back to `localStorage` only on modification.
- **Cross-Tab Synchronization**: Automatically listens for `storage` events to sync the in-memory cache across multiple tabs or windows in real-time.
- **Dynamic CSS Mask Icons**: Uses raw SVG assets styled and painted dynamically using CSS `mask-image` rules.
- **Premium Glassmorphism Design**: Sleek dark mode styling with vibrant gradients, custom Outfit & Plus Jakarta Sans typography, and custom prioritization badges.

## Getting Started

### Prerequisites

You need [Node.js](https://nodejs.org/) installed to build and run this application.

### Installation

Clone the repository and install the dependencies:

```bash
npm install
```

### Development Server

Run the Webpack development server locally:

```bash
npm start
```

This will spin up a development server and automatically open the application in your browser.

### Build

Compile the production bundle (minified and optimized javascript/assets inside `dist/`):

```bash
npm run build
```

### Deployment

Deploy the application to GitHub Pages:

```bash
npm run deploy
```
