import { useEffect } from "react";
import { useFilteredBlogs } from "../hooks/useFilteredBlogs";
import BlogList from "../components/BlogList";
import BlogStats from "../components/BlogStats";
import { WarningTriangle } from "iconoir-react"; // Nice alert vector icon

export default function Blogs({ onAddClick, onEditClick }) {    
    const { 
        blogs, 
        filteredBlogs, 
        category, 
        updateCategory,
        loading,
        error,
        loadBlogs
    } = useFilteredBlogs();

    // Trigger async database fetch when this page loads
    useEffect(() => {
        loadBlogs();
    }, [loadBlogs]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Blog Dashboard</h1>
                    <p className="mt-2 text-sm text-gray-500">Manage, filter, and track metrics across your technical articles.</p>
                </div>
                <button
                    onClick={onAddClick}
                    disabled={loading || error}
                    className="px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:cursor-pointer"
                >
                    + Write New Post
                </button>
            </div>

            {/* --- CONDITION 1: ERROR BOUNDARY STATE --- */}
            {error && (
                <div className="flex items-center gap-3 p-4 my-6 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl">
                    <WarningTriangle className="w-5 h-5 text-red-500 shrink-0" />
                    <div>
                        <span className="font-bold">Fetch Error:</span> {error} Please try reloading the page.
                    </div>
                </div>
            )}

            {/* --- CONDITION 2: ASYNC LOADING SPINNER STATE --- */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                    {/* Modern fluid rotating CSS loading spinner */}
                    <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="text-sm font-medium text-gray-500">Fetching database resources...</p>
                </div>
            ) : (
                /* --- CONDITION 3: SUCCESSFUL RENDER STATE --- */
                !error && (
                    <>
                        <BlogStats blogs={blogs} />

                        {/* Filtering Bar */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 my-6 bg-gray-50 rounded-xl border border-gray-200">
                            <div className="flex items-center gap-3">
                                <label htmlFor="category-select" className="text-sm font-semibold text-gray-700 whitespace-nowrap">
                                    Filter Category:
                                </label>
                                <select 
                                    name="category-select" 
                                    id="category-select"
                                    value={category}  
                                    onChange={(e) => updateCategory(e.target.value)}
                                    className="block w-full sm:w-48 pl-3 pr-10 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="all">All Categories</option>
                                    <option value="react">React</option>
                                    <option value="redux">Redux</option>
                                    <option value="node">Node</option>
                                    <option value="tailwind">Tailwind</option>
                                </select>
                            </div>

                            <span className="text-sm font-medium text-gray-500 bg-white px-3 py-1.5 rounded-md border border-gray-100 shadow-sm">
                                Found <strong className="text-gray-800">{filteredBlogs.length}</strong> matching articles
                            </span>
                        </div>

                        {/* Interactive Grid List View */}
                        <section className="mt-6">
                            <BlogList blogs={filteredBlogs} onEdit={onEditClick} />
                        </section>
                    </>
                )
            )}
        </div>
    );
}



// import { useFilteredBlogs } from "../hooks/useFilteredBlogs";
// import BlogList from "../components/BlogList";
// import BlogStats from "../components/BlogStats";

// export default function Blogs({ onAddClick, onEditClick }) {    
//     const { 
//         blogs, 
//         filteredBlogs, 
//         category, 
//         updateCategory 
//     } = useFilteredBlogs(); // 🎯 Clean Hook API

//     return (
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//                 <div>
//                     <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
//                         Blog Dashboard
//                     </h1>
//                     <p className="mt-2 text-sm text-gray-500">
//                         Manage, filter, and track metrics across your technical articles.
//                     </p>
//                 </div>
//                 <button
//                     onClick={onAddClick}
//                     className="px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:cursor-pointer"
//                 >
//                     + Write New Post
//                 </button>
//             </div>
            
//             <BlogStats blogs={blogs} />

//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 my-6 bg-gray-50 rounded-xl border border-gray-200">
//                 <div className="flex items-center gap-3">
//                     <label htmlFor="category-select" className="text-sm font-semibold text-gray-700 whitespace-nowrap">
//                         Filter Category:
//                     </label>
//                     <select 
//                         name="category-select" 
//                         id="category-select"
//                         value={category}  
//                         onChange={(e) => updateCategory(e.target.value)}
//                         className="block w-full sm:w-48 pl-3 pr-10 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     >
//                         <option value="all">All Categories</option>
//                         <option value="react">React</option>
//                         <option value="redux">Redux</option>
//                         <option value="node">Node</option>
//                         <option value="tailwind">Tailwind</option>
//                     </select>
//                 </div>

//                 <span className="text-sm font-medium text-gray-500 bg-white px-3 py-1.5 rounded-md border border-gray-100 shadow-sm">
//                     Found <strong className="text-gray-800">{filteredBlogs.length}</strong> matching articles
//                 </span>
//             </div>

//             <section className="mt-6">
//                 <BlogList blogs={filteredBlogs} onEdit={onEditClick} />
//             </section>
//         </div>
//     );
// }



// import BlogList from "../components/BlogList";
// import BlogStats from "../components/BlogStats";

// export default function Blogs({
//     blogs,
//     filteredBlogs,
//     category,
//     updateCategory,
//     deleteBlog,
//     toggleFavorite,
//     toggleFeatured,
//     onAddClick,  // New Prop
//     onEditClick  // New Prop
// }) {    
//     return (
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//             {/* Page Header */}
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//                 <div>
//                     <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
//                         Blog Dashboard
//                     </h1>
//                     <p className="mt-2 text-sm text-gray-500">
//                         Manage, filter, and track metrics across your technical articles.
//                     </p>
//                 </div>
//                 {/* BRAND NEW: Styled Add Article button layout */}
//                 <button
//                     onClick={onAddClick}
//                     className="self-start sm:self-auto px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:cursor-pointer"
//                 >
//                     + Write New Post
//                 </button>
//             </div>
            
//             {/* Analytics Section */}
//             <BlogStats blogs={blogs} />

//             {/* Filtering Control Bar */}
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 my-6 bg-gray-50 rounded-xl border border-gray-200">
//                 <div className="flex items-center gap-3">
//                     <label htmlFor="category-select" className="text-sm font-semibold text-gray-700 whitespace-nowrap">
//                         Filter Category:
//                     </label>
//                     <select 
//                         name="category-select" 
//                         id="category-select"
//                         value={category}  
//                         onChange={(e) => updateCategory(e.target.value)}
//                         className="block w-full sm:w-48 pl-3 pr-10 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer"
//                     >
//                         <option value="all">All Categories</option>
//                         <option value="react">React</option>
//                         <option value="redux">Redux</option>
//                         <option value="node">Node</option>
//                         <option value="tailwind">Tailwind</option>
//                     </select>
//                 </div>

//                 <span className="text-sm font-medium text-gray-500 bg-white px-3 py-1.5 rounded-md border border-gray-100 shadow-sm self-start sm:self-auto">
//                     Found <strong className="text-gray-800">{filteredBlogs.length}</strong> matching articles
//                 </span>
//             </div>

//             {/* Interactive Grid List View */}
//             <section className="mt-6">
//                 <BlogList 
//                     blogs={filteredBlogs} 
//                     onDelete={deleteBlog}
//                     onToggleFavorite={toggleFavorite}
//                     onToggleFeatured={toggleFeatured}
//                     onEdit={onEditClick} // Forward Edit click to individual card renderers
//                 />
//             </section>
//         </div>
//     );
// }



// import BlogList from "../components/BlogList";
// import BlogStats from "../components/BlogStats";

// export default function Blogs({
//     blogs,
//     filteredBlogs,
//     category,
//     updateCategory,
//     deleteBlog,
//     toggleFavorite,
//     toggleFeatured
// }) {    
//     return (
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//             {/* Page Header */}
//             <div className="mb-6">
//                 <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
//                     Blog Dashboard
//                 </h1>
//                 <p className="mt-2 text-sm text-gray-500">
//                     Manage, filter, and track metrics across your technical articles.
//                 </p>
//             </div>
            
//             {/* Analytics Section */}
//             <BlogStats blogs={blogs} />

//             {/* Filtering Control Bar */}
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 my-6 bg-gray-50 rounded-xl border border-gray-200">
//                 <div className="flex items-center gap-3">
//                     <label 
//                         htmlFor="category-select" 
//                         className="text-sm font-semibold text-gray-700 whitespace-nowrap"
//                     >
//                         Filter Category:
//                     </label>
//                     <select 
//                         name="category-select" 
//                         id="category-select"
//                         value={category}  
//                         onChange={(e) => updateCategory(e.target.value)}
//                         className="block w-full sm:w-48 pl-3 pr-10 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer"
//                     >
//                         <option value="all">All Categories</option>
//                         <option value="react">React</option>
//                         <option value="redux">Redux</option>
//                         <option value="node">Node</option>
//                         <option value="tailwind">Tailwind</option>
//                     </select>
//                 </div>

//                 {/* Counter Metric */}
//                 <span className="text-sm font-medium text-gray-500 bg-white px-3 py-1.5 rounded-md border border-gray-100 shadow-sm self-start sm:self-auto">
//                     🚀 Found <strong className="text-gray-800">{filteredBlogs.length}</strong> matching articles
//                 </span>
//             </div>

//             {/* Interactive Grid List View */}
//             <section className="mt-6">
//                 <BlogList 
//                     blogs={filteredBlogs} 
//                     onDelete={deleteBlog}
//                     onToggleFavorite={toggleFavorite}
//                     onToggleFeatured={toggleFeatured}
//                 />
//             </section>
//         </div>
//     );
// }


// import BlogList from "../components/BlogList";
// import BlogStats from "../components/BlogStats";

// export default function Blogs({
//     blogs,
//     filteredBlogs,
//     category,
//     updateCategory,
//     deleteBlog,
//     toggleFavorite,
//     toggleFeatured
// }) {
//     // Helper dummy handler to test your add functionality before you build a real form
//     const handleAddDummyBlog = () => {
//         addBlog({
//             id: 5,
//             title: "Exploring React Custom Hooks",
//             category: "React",
//             author: "Anonymous Developer",
//             readingTime: 5,
//             featured: false
//         });
//     };
    
    
//     return(
//         <>
//             <h1>Blog Dashboard</h1>
            
//             {/* Passing live blogs state so counts change dynamically */}
//             <BlogStats blogs={blogs} />
            
//             {/* <div>
//                 <button onClick={handleAddDummyBlog}>+ Add Quick Test Blog</button>
//             </div> */}

//             {/* Category Filters */}
//             <div>
//                 <label htmlFor="category-select">Category: </label>
//                 <select 
//                     name="category-select" 
//                     id="category-select"
//                     value={category}  
//                     onChange={(e) => updateCategory(e.target.value)}
//                 >
//                     <option value="all">All</option>
//                     <option value="react">React</option>
//                     <option value="redux">Redux</option>
//                     <option value="node">Node</option>
//                     <option value="tailwind">Tailwind</option>
//                 </select>
//             </div>

//             {/* Blog Count & Results */}
//             <section>
//                 <p>{filteredBlogs.length} blogs matching filters</p>
//                 <BlogList 
//                     blogs={filteredBlogs} 
//                     onDelete={deleteBlog}
//                     onToggleFavorite={toggleFavorite}
//                     onToggleFeatured={toggleFeatured}
//                 />
//             </section>
//         </>
//     );
// }

