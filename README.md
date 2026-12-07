# BloggoNerd - React JS Blog Dashboard

## Project Overview

**BloggoNerd** is a modern, responsive web application engineered to manage, filter, and analyze technical articles across various developer stack niches. Built on top of **React 19**, **Redux Toolkit**, **React Router v7**, and **Tailwind CSS v4** via **Vite 8**, the application provides a centralized administrative dashboard for technical content. 

The dashboard enables content managers and developers to view real-time article analytics, filter articles dynamically by category or search query, execute full CRUD (Create, Read, Update, Delete) operations through an interactive modal interface, mark priority content as favorite or featured, and handle asynchronous data flows with built-in loading spinners and error handling.

---

## Features

### 1. Centralized Redux State & Async Data Layer
- **Redux Toolkit Architecture**: All application state—including raw article items, search text queries, active category filters, loading indicators, and error messages—is managed via a centralized Redux store (`src/app/store.js`) and slice (`src/features/blogs/blogSlice.js`).
- **Simulated Asynchronous API Thunk**: Implements `fetchBlogs`, a Redux `createAsyncThunk` function that models real-world database interactions by introducing a 1.5-second network delay before loading seed articles from `src/data/blogs.js`.
- **Custom React Hook Abstraction**: Encapsulates Redux dispatchers and selectors inside `useFilteredBlogs` (`src/hooks/useFilteredBlogs.jsx`), providing a clean, memoized API with `useMemo` and `useCallback` for downstream components.

### 2. Article Analytics & Metrics
- **Dynamic Metric Display**: The `BlogStats` component automatically calculates and renders the total number of articles present in the state alongside the average reading time (in minutes, formatted to one decimal place).

### 3. Real-Time Search & Category Filtering
- **Controlled Search Input**: Auto-focused search bar (`SearchBar.jsx`) leveraging `useRef` to instantly filter articles matching title queries.
- **Category Selection**: Multi-category dropdown filter supporting targeted views for `React`, `Redux`, `Node`, and `Tailwind` articles, as well as an `All Categories` view.
- **Filtered Result Counter**: Live feedback showing the count of articles matching current search and category criteria.

### 4. Interactive Article Management (CRUD)
- **Shared Modal Interface**: `BlogFormModal.jsx` handles both post creation (Add Mode) and post updates (Edit Mode). Captures details such as Blog ID, Blog Title, Author Name, Reading Time (mins), Category Selection, and Featured Post status.
- **Card-Level Operations**: `BlogCard.jsx` instances feature memoized action trays allowing users to:
  - Toggle **Favorite** status (marked with a Star icon and amber badge).
  - Toggle **Featured** status (marked with a Flash icon and blue badge).
  - Trigger **Edit** mode in the shared form modal.
  - Instantly **Delete** the article from state.

### 5. Multi-Page Client Routing & Modern UI
- **React Router Navigation**: Smooth client-side navigation between Home (`/`), Dashboard (`/blogs`), and About (`/about`).
- **Tailwind CSS Styling & Iconography**: Styled with Tailwind CSS utility classes and powered by `iconoir-react` vector icons (`Star`, `Edit`, `Trash`, `Flash`, `PagePlus`, `EditPencil`, `Xmark`, `WarningTriangle`).
- **Resilient UI States**: Features empty state prompts when no articles match filters, a fluid loading spinner during data fetching, and alert banner styling for error conditions.

---

## Tech Stack

| Category | Technology / Library | Version | Usage Purpose |
| :--- | :--- | :--- | :--- |
| **UI Framework** | React | `^19.2.8` | Core component view framework |
| **DOM Rendering** | React DOM | `^19.2.8` | DOM rendering engine |
| **State Management** | @reduxjs/toolkit | `^2.13.0` | Global state slices and async thunks |
| **Redux Binding** | react-redux | `^9.3.0` | React context bindings for Redux store |
| **Client Routing** | react-router-dom | `^7.18.4` | Single-page app client routing |
| **Build Tool & Dev Server** | Vite | `^8.3.0` | Next-generation frontend build tooling |
| **React Vite Plugin** | @vitejs/plugin-react | `^6.1.1` | Vite plugin for React fast refresh |
| **Styling Framework** | Tailwind CSS | `^4.3.3` | Utility-first CSS styling engine |
| **Tailwind Vite Plugin** | @tailwindcss/vite | `^4.3.3` | Direct Vite integration for Tailwind v4 |
| **Icon System** | iconoir-react | `^7.12.1` | Lightweight SVG icon set |
| **Code Linting** | ESLint | `^10.10.0` | Code quality and hook rule enforcement |

---

## Project Structure

```text
raja-saqib-react-js-blog-dashboard-ui/
├── eslint.config.js          # Flat ESLint configuration rules
├── index.html                # Entry HTML template
├── package.json              # Project dependencies and npm scripts
├── vite.config.js            # Vite build configuration with Tailwind plugin
├── public/                   # Static assets public folder
└── src/                      # Source code directory
    ├── App.css               # Application custom component styles
    ├── App.jsx               # Root layout, router setup, and modal state coordinator
    ├── index.css             # Base stylesheet importing Tailwind CSS
    ├── main.jsx              # Entry point mounting Redux Provider & BrowserRouter
    ├── assets/               # Static image and vector assets
    ├── app/
    │   └── store.js          # Central Redux store configuration
    ├── components/           # Reusable UI components
    │   ├── BlogCard.jsx      # Memoized article card component with action controls
    │   ├── BlogFormModal.jsx # Dynamic modal form for creating and updating articles
    │   ├── BlogList.jsx      # Responsive grid list renderer for article cards
    │   ├── BlogLogo.jsx      # Vector SVG brand logo illustration
    │   ├── BlogStats.jsx     # Analytics summary bar for post counts and read times
    │   ├── Header.jsx        # Navigation header containing logo, search, and nav links
    │   ├── NavBar.jsx        # Navigation bar with active route highlighting
    │   └── SearchBar.jsx     # Auto-focused controlled search input field
    ├── data/
    │   └── blogs.js          # Initial mock data array for blog articles
    ├── features/
    │   └── blogs/
    │       └── blogSlice.js  # Redux Toolkit slice containing state, reducers & thunks
    ├── hooks/
    │   └── useFilteredBlogs.jsx # Custom hook encapsulating Redux state & memoized filters
    └── pages/                # Page-level route views
        ├── About.jsx         # Tech topic breakdown and platform overview
        ├── Blogs.jsx         # Main Blog Dashboard with stats, filters, and list view
        └── Home.jsx          # Hero welcome page with quick navigation action buttons
```

---

## Prerequisites

Before setting up and running the application, ensure that your local environment meets the following software requirements:

- **Node.js**: Version `18.0.0` or higher (Node.js 20+ recommended).
- **Package Manager**: `npm` (v9+ comes bundled with Node.js) or `yarn` / `pnpm`.
- **Browser**: Any modern web browser with ES module support (Chrome, Firefox, Safari, Edge).

---

## Installation Steps

Follow these steps to clone, configure, and launch the application locally:

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd raja-saqib-react-js-blog-dashboard-ui
   ```

2. **Install Project Dependencies**
   Install the required Node.js packages defined in `package.json`:
   ```bash
   npm install
   ```

3. **Start the Vite Development Server**
   Launch the local dev server with Hot Module Replacement (HMR):
   ```bash
   npm run dev
   ```

4. **Access the Application**
   Open your browser and navigate to the local URL indicated in the terminal (typically `http://localhost:5173`).

---

## Usage with Examples

### 1. Available NPM Scripts

- **Run Development Server**:
  ```bash
  npm run dev
  ```
- **Build Production Artifacts**:
  ```bash
  npm run build
  ```
- **Preview Production Build Locally**:
  ```bash
  npm run preview
  ```
- **Run ESLint Code Quality Checks**:
  ```bash
  npm run lint
  ```

### 2. Working with the Redux Custom Hook (`useFilteredBlogs`)

Components interact with global blog state through the custom `useFilteredBlogs` hook. Below is an example of consuming the hook to trigger search updates and fetch operations:

```javascript
import { useEffect } from "react";
import { useFilteredBlogs } from "./hooks/useFilteredBlogs";

export default function CustomDashboardWidget() {
  const { 
    filteredBlogs, 
    search, 
    updateSearch, 
    loadBlogs, 
    loading 
  } = useFilteredBlogs();

  useEffect(() => {
    loadBlogs(); // Triggers the fetchBlogs async thunk
  }, [loadBlogs]);

  return (
    <div>
      <input 
        type="text" 
        value={search} 
        onChange={(e) => updateSearch(e.target.value)} 
        placeholder="Search articles..."
      />
      {loading ? (
        <p>Loading articles...</p>
      ) : (
        <p>Found {filteredBlogs.length} matching articles.</p>
      )}
    </div>
  );
}
```

### 3. Managing Blog Articles via Redux Actions

The Redux slice (`blogSlice.js`) supports adding, updating, toggling flags, and deleting articles:

```javascript
import { useDispatch } from "react-redux";
import { addBlog, toggleFavorite, deleteBlog } from "./features/blogs/blogSlice";

function ArticleController() {
  const dispatch = useDispatch();

  // Add a new blog article
  const handleCreate = () => {
    dispatch(addBlog({
      id: 5,
      title: "Mastering React 19 Features",
      category: "React",
      author: "Raja Saqib",
      readingTime: 6,
      featured: true
    }));
  };

  // Toggle favorite state by ID
  const handleFavorite = (id) => {
    dispatch(toggleFavorite(id));
  };

  // Remove article by ID
  const handleRemove = (id) => {
    dispatch(deleteBlog(id));
  };

  return (
    <div>
      <button onClick={handleCreate}>+ Add Article</button>
    </div>
  );
}
```

---

## License

This project is open-source and available under the standard **MIT License**. You are free to inspect, modify, and distribute the codebase in accordance with standard open-source license terms.

---

## Credits

- **Project Author & Maintainer**: Developed by **Raja Saqib** (`raja-saqib-react-js-blog-dashboard-ui`).
- **Brand & Application Name**: **BloggoNerd** content management dashboard.
- **Iconography**: Icons provided by Iconoir React (`iconoir-react`).
- **Tooling Ecosystem**: Built with React, Redux Toolkit, React Router, Tailwind CSS, and Vite.
