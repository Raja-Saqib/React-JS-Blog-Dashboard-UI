import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import About from "./pages/About";
import BlogFormModal from "./components/BlogFormModal"; // Import your new modal

import { useFilteredBlogs } from "./hooks/useFilteredBlogs"; 

export default function App() {
    const { 
        blogs,
        filteredBlogs,
        search, 
        category,
        updateSearch, 
        updateCategory,
        addBlog,
        deleteBlog,
        updateBlog, // Already available from your hook
        toggleFavorite,
        toggleFeatured
    } = useFilteredBlogs();

    // Modal Control States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBlog, setEditingBlog] = useState(null);

    // Trigger Form in ADD Mode
    const handleOpenAddForm = () => {
        setEditingBlog(null);
        setIsModalOpen(true);
    };

    // Trigger Form in EDIT Mode
    const handleOpenEditForm = (id) => {
        const targetBlog = blogs.find(b => b.id === id);
        setEditingBlog(targetBlog);
        setIsModalOpen(true);
    };

    // Dispatcher for Form Data
    const handleFormSubmit = (formData) => {
        if (editingBlog) {
            updateBlog(editingBlog.id, formData);
        } else {
            addBlog(formData);
        }
    };

    return (
        <>
            <Header search={search} onSearchChange={updateSearch} />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route 
                        path="/blogs" 
                        element={
                            <Blogs 
                                blogs={blogs}
                                filteredBlogs={filteredBlogs}
                                category={category}
                                updateCategory={updateCategory}
                                deleteBlog={deleteBlog}
                                toggleFavorite={toggleFavorite}
                                toggleFeatured={toggleFeatured}
                                onAddClick={handleOpenAddForm} // Pass Add action down
                                onEditClick={handleOpenEditForm} // Pass Edit action down
                            />
                        } 
                    />
                    <Route path="/about" element={<About />} />
                </Routes>
            </main>

            {/* Render the shared Form Modal */}
            <BlogFormModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleFormSubmit}
                editingBlog={editingBlog}
            />
        </>
    );
}


// import { Routes, Route } from "react-router-dom";
// import Header from "./components/Header";
// import Home from "./pages/Home";
// import Blogs from "./pages/Blogs";
// import About from "./pages/About";

// import { useFilteredBlogs } from "./hooks/useFilteredBlogs"; 

// export default function App() {
//     const { 
//         blogs,
//         filteredBlogs,
//         search, 
//         category,
//         updateSearch, 
//         updateCategory,
//         deleteBlog,
//         toggleFavorite,
//         toggleFeatured
//     } = useFilteredBlogs();

//     return (
//         <>
//             <Header search={search} onSearchChange={updateSearch} />
//             <main>
//                 <Routes>
//                     <Route path="/" element={<Home />} />
//                     <Route 
//                         path="/blogs" 
//                         element={
//                             <Blogs 
//                                 blogs={blogs}
//                                 filteredBlogs={filteredBlogs}
//                                 category={category}
//                                 updateCategory={updateCategory}
//                                 deleteBlog={deleteBlog}
//                                 toggleFavorite={toggleFavorite}
//                                 toggleFeatured={toggleFeatured}
//                             />
//                         } 
//                     />
//                     <Route path="/about" element={<About />} />
//                 </Routes>
//             </main>
//         </>
//     );
// }




// import BlogList from "./components/BlogList";
// import BlogStats from "./components/BlogStats";
// import Header from "./components/Header";
// import { initialBlogs } from "./data/blogs";
// import { useFilteredBlogs } from "./hooks/useFilteredBlogs"; // Adjust path if needed

// export default function App() {
//     const { 
//         filteredBlogs, 
//         search, 
//         category, 
//         updateSearch, 
//         updateCategory 
//     } = useFilteredBlogs();
    
//     return (
//         <>
//             <Header search={search} onSearchChange={updateSearch} />
//             <h1>Blog Dashboard</h1>
//             <BlogStats blogs={initialBlogs} />
            
//             <main>
//                 {/* Category Filters */}
//                 <div>
//                     <label htmlFor="category-select">Category: </label>
//                     <select 
//                         name="category-select" 
//                         id="category-select"
//                         value={category}  
//                         onChange={(e) => updateCategory(e.target.value)}>
//                         <option value="all">All</option>
//                         <option value="react">React</option>
//                         <option value="redux">Redux</option>
//                         <option value="node">Node</option>
//                         <option value="tailwind">Tailwind</option>
//                     </select>
//                 </div>

//                 {/* Blog Count & Results */}
//                 <section>
//                     <p>{filteredBlogs.length} blogs found</p>
//                     <BlogList blogs={filteredBlogs} />
//                 </section>
//             </main>
//         </>
//     );
// }

// export default function App() {
//     const { 
//         filteredBlogs, 
//         search, 
//         category, 
//         updateSearch, 
//         updateCategory 
//     } = useFilteredBlogs();
    
//     // Static array of categories for structure; you can update these later
//     const categories = ["all", "tech", "lifestyle", "design"]; 

//     return (
//         <>
//             <Header />
//             <h1>Blog Dashboard</h1>
//             <BlogStats blogs={initialBlogs} />
            
//             <main>
//                 {/* Controlled Search Bar */}
//                 <SearchBar search={search} onSearchChange={updateSearch} />

//                 {/* Category Filters */}
//                 <div>
//                     {categories.map((cat) => (
//                         <button
//                             key={cat}
//                             onClick={() => updateCategory(cat)}
//                             disabled={category === cat} // Optional: disables button if already active
//                         >
//                             {cat.toUpperCase()}
//                         </button>
//                     ))}
//                 </div>

//                 {/* Blog Count & Results */}
//                 <section>
//                     <p>{filteredBlogs.length} blogs found</p>
//                     <BlogList blogs={filteredBlogs} />
//                 </section>
//             </main>
//         </>
//     );
// }






// export default function App() {
//     return (
//         <>
//             <Header />
//             <BlogStats blogs={initialBlogs} />
//             <BlogList blogs={initialBlogs} />
//         </>
//     );
// }

// import { useFilteredBlogs } from "../hooks/useFilteredBlogs"; // Adjust path as needed
// import SearchBar from "./SearchBar";
// import BlogList from "./BlogList";

// export default function BlogDashboard() {
//     const { 
//         filteredBlogs, 
//         search, 
//         category, 
//         updateSearch, 
//         updateCategory 
//     } = useFilteredBlogs();

//     const categories = ["all", "tech", "lifestyle", "design"]; // Replace with your actual categories

//     return (
//         <div style={{ padding: "20px" }}>
//             <h1>My Tech Blog</h1>
            
//             {/* Search Bar */}
//             <SearchBar search={search} onSearchChange={updateSearch} />

//             {/* Category Filter Buttons */}
//             <div style={{ margin: "15px 0" }}>
//                 {categories.map((cat) => (
//                     <button
//                         key={cat}
//                         onClick={() => updateCategory(cat)}
//                         style={{
//                             marginRight: "8px",
//                             padding: "6px 12px",
//                             backgroundColor: category === cat ? "#0070f3" : "#ccc",
//                             color: category === cat ? "white" : "black",
//                             border: "none",
//                             borderRadius: "4px",
//                             cursor: "pointer"
//                         }}
//                     >
//                         {cat.toUpperCase()}
//                     </button>
//                 ))}
//             </div>

//             {/* Results Counter & List */}
//             <p>{filteredBlogs.length} blogs found</p>
//             <BlogList blogs={filteredBlogs} />
//         </div>
//     );
// }





// const [searchParams, setSearchParams] = useSearchParams();

//     const search = searchParams.get('search') || '';
//     const category = searchParams.get('')

//     <select name="category" id="category">
//         <option value="Technology"></option>
//         <option value="Politics"></option>
//         <option value="Food"></option>
//         <option value="Showbiz"></option>
//         <option value="Business"></option>
//     </select>




// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
