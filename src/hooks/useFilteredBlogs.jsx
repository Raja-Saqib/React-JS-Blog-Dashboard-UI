import { useSelector, useDispatch } from "react-redux";
import { useMemo, useCallback } from "react";
import { 
    addBlog, 
    deleteBlog, 
    updateBlog, 
    toggleFavorite, 
    toggleFeatured,
    setSearchText,
    setSelectedCategory,
    fetchBlogs // Import the thunk
} from "../features/blogs/blogSlice";

export function useFilteredBlogs() {
    const dispatch = useDispatch();

    const { items: blogs, searchText, selectedCategory, loading, error } = useSelector((state) => state.blogs);

    const filteredBlogs = useMemo(() => {
        if (!blogs) return [];
        return blogs.filter((blog) => {
            const searchMatch = blog.title
                ? blog.title.toLowerCase().includes(searchText.toLowerCase())
                : false;
            const currentCategory = selectedCategory.toLowerCase();
            const blogCategory = blog.category ? blog.category.toLowerCase() : "";
            return (currentCategory === "all" || blogCategory === currentCategory) && searchMatch;
        });
    }, [blogs, searchText, selectedCategory]);

    // Dispatch async thunk
    const loadBlogs = useCallback(() => {
        dispatch(fetchBlogs());
    }, [dispatch]);

    const handleAddBlog = useCallback((blogData) => dispatch(addBlog(blogData)), [dispatch]);
    const handleDeleteBlog = useCallback((id) => dispatch(deleteBlog(id)), [dispatch]);
    const handleUpdateBlog = useCallback((id, updatedFields) => dispatch(updateBlog({ id, updatedFields })), [dispatch]);
    const handleToggleFavorite = useCallback((id) => dispatch(toggleFavorite(id)), [dispatch]);
    const handleToggleFeatured = useCallback((id) => dispatch(toggleFeatured(id)), [dispatch]);
    const handleUpdateSearch = useCallback((value) => dispatch(setSearchText(value)), [dispatch]);
    const handleUpdateCategory = useCallback((value) => dispatch(setSelectedCategory(value)), [dispatch]);

    return {
        blogs,
        filteredBlogs,
        search: searchText,
        category: selectedCategory,
        loading, // Exposed
        error,   // Exposed
        loadBlogs, // Exposed
        addBlog: handleAddBlog,
        deleteBlog: handleDeleteBlog,
        updateBlog: handleUpdateBlog,
        toggleFavorite: handleToggleFavorite,
        toggleFeatured: handleToggleFeatured,
        updateSearch: handleUpdateSearch,
        updateCategory: handleUpdateCategory
    };
}



// import { useSelector, useDispatch } from "react-redux";
// import { useMemo, useCallback } from "react";
// import { 
//     addBlog, 
//     deleteBlog, 
//     updateBlog, 
//     toggleFavorite, 
//     toggleFeatured,
//     setSearchText,
//     setSelectedCategory
// } from "../features/blogs/blogSlice";

// export function useFilteredBlogs() {
//     const dispatch = useDispatch();

//     // 1. Pull data directly from centralized Redux state
//     const { items: blogs, searchText, selectedCategory, loading, error } = useSelector((state) => state.blogs);

//     // 2. Perform filtering calculations efficiently
//     const filteredBlogs = useMemo(() => {
//         if (!blogs) return [];
//         return blogs.filter((blog) => {
//             const searchMatch = blog.title
//                 ? blog.title.toLowerCase().includes(searchText.toLowerCase())
//                 : false;

//             const currentCategory = selectedCategory.toLowerCase();
//             const blogCategory = blog.category ? blog.category.toLowerCase() : "";

//             return (currentCategory === "all" || blogCategory === currentCategory) && searchMatch;
//         });
//     }, [blogs, searchText, selectedCategory]);

//     // 3. Wrap action triggers in useCallback to maintain reference consistency
//     const handleAddBlog = useCallback((blogData) => {
//         dispatch(addBlog(blogData));
//     }, [dispatch]);

//     const handleDeleteBlog = useCallback((id) => {
//         dispatch(deleteBlog(id));
//     }, [dispatch]);

//     const handleUpdateBlog = useCallback((id, updatedFields) => {
//         dispatch(updateBlog({ id, updatedFields }));
//     }, [dispatch]);

//     const handleToggleFavorite = useCallback((id) => {
//         dispatch(toggleFavorite(id));
//     }, [dispatch]);

//     const handleToggleFeatured = useCallback((id) => {
//         dispatch(toggleFeatured(id));
//     }, [dispatch]);

//     const handleUpdateSearch = useCallback((value) => {
//         dispatch(setSearchText(value));
//     }, [dispatch]);

//     const handleUpdateCategory = useCallback((value) => {
//         dispatch(setSelectedCategory(value));
//     }, [dispatch]);

//     // Return the absolute clean single source of truth API
//     return {
//         blogs,
//         filteredBlogs,
//         search: searchText,
//         category: selectedCategory,
//         loading,
//         error,
//         addBlog: handleAddBlog,
//         deleteBlog: handleDeleteBlog,
//         updateBlog: handleUpdateBlog,
//         toggleFavorite: handleToggleFavorite,
//         toggleFeatured: handleToggleFeatured,
//         updateSearch: handleUpdateSearch,
//         updateCategory: handleUpdateCategory
//     };
// }



// import { useSearchParams } from "react-router-dom";
// import { useMemo, useState, useCallback } from "react"; // 1. Imported useCallback
// import { initialBlogs } from "../data/blogs";

// export function useFilteredBlogs() {
//     const [searchParams, setSearchParams] = useSearchParams();
//     const [blogs, setBlogs] = useState(initialBlogs);

//     const search = searchParams.get("search") || "";
//     const category = searchParams.get("category") || "all";

//     const filteredBlogs = useMemo(() => {
//         if (!blogs) return [];
//         return blogs.filter((blog) => {
//             const searchMatch = blog.title
//                 ? blog.title.toLowerCase().includes(search.toLowerCase())
//                 : false;
//             const currentCategory = category.toLowerCase();
//             const blogCategory = blog.category ? blog.category.toLowerCase() : "";
//             return (currentCategory === "all" || blogCategory === currentCategory) && searchMatch;
//         });
//     }, [blogs, search, category]);

//     // Add Blog doesn't go down to individual cards, but it's safe to cache too!
//     const addBlog = useCallback((newBlog) => {
//         setBlogs((prev) => [
//             {
//                 ...newBlog,
//                 // id: Date.now(),
//                 isFavorite: false,
//                 featured: newBlog.featured || false,
//             },
//             ...prev,
//         ]);
//     }, []); // Empty array because setBlogs uses a functional state updater

//     // 2. Wrapped Delete function in useCallback
//     const deleteBlog = useCallback((id) => {
//         setBlogs((prev) => prev.filter((blog) => blog.id !== id));
//     }, []); 

//     // 3. Wrapped Update function in useCallback
//     const updateBlog = useCallback((id, updatedFields) => {
//         setBlogs((prev) =>
//             prev.map((blog) => (blog.id === id ? { ...blog, ...updatedFields } : blog))
//         );
//     }, []);

//     // 4. Wrapped Favorite function in useCallback
//     const toggleFavorite = useCallback((id) => {
//         setBlogs((prev) =>
//             prev.map((blog) => (blog.id === id ? { ...blog, isFavorite: !blog.isFavorite } : blog))
//         );
//     }, []);

//     // 5. Wrapped Toggle Featured function in useCallback
//     const toggleFeatured = useCallback((id) => {
//         setBlogs((prev) =>
//             prev.map((blog) => (blog.id === id ? { ...blog, featured: !blog.featured } : blog))
//         );
//     }, []);

//     const updateSearch = (value) => {
//         setSearchParams((prev) => {
//             if (!value) prev.delete("search");
//             else prev.set("search", value);
//             return prev;
//         });
//     };

//     const updateCategory = (value) => {
//         setSearchParams((prev) => {
//             if (value === "all") prev.delete("category");
//             else prev.set("category", value);
//             return prev;
//         });
//     };

//     return {
//         blogs,
//         filteredBlogs,
//         search,
//         category,
//         updateSearch,
//         updateCategory,
//         addBlog,
//         deleteBlog,
//         updateBlog,
//         toggleFavorite,
//         toggleFeatured
//     };
// }




// import { useSearchParams } from "react-router-dom";
// import { useMemo, useState } from "react";
// import { initialBlogs } from "../data/blogs";

// export function useFilteredBlogs() {
//     const [searchParams, setSearchParams] = useSearchParams();
//     // 1. Maintain a dynamic local state of your blogs
//     const [blogs, setBlogs] = useState(initialBlogs);

//     const search = searchParams.get("search") || "";
//     const category = searchParams.get("category") || "all";

//     // 2. Filter dynamically from the updated state instead of static initialBlogs
//     const filteredBlogs = useMemo(() => {
//         if (!blogs) return [];

//         return blogs.filter((blog) => {
//             const searchMatch = blog.title
//                 ? blog.title.toLowerCase().includes(search.toLowerCase())
//                 : false;

//             const currentCategory = category.toLowerCase();
//             const blogCategory = blog.category ? blog.category.toLowerCase() : "";

//             const categoryMatch = currentCategory === "all" || blogCategory === currentCategory;

//             return searchMatch && categoryMatch;
//         });
//     }, [blogs, search, category]);

//     /* ==========================================
//        🆕 BLOG CRUD OPERATIONS
//        ========================================== */

//     // Add Blog
//     const addBlog = (newBlog) => {
//         const blogWithId = {
//             ...newBlog,
//             // id: Date.now(), // Generate unique numeric ID
//             isFavorite: false,
//             featured: newBlog.featured || false,
//         };
//         setBlogs((prev) => [blogWithId, ...prev]);
//     };

//     // Delete Blog
//     const deleteBlog = (id) => {
//         setBlogs((prev) => prev.filter((blog) => blog.id !== id));
//     };

//     // Update Blog (updates any key-value pairs matching the ID)
//     const updateBlog = (id, updatedFields) => {
//         setBlogs((prev) =>
//             prev.map((blog) => (blog.id === id ? { ...blog, ...updatedFields } : blog))
//         );
//     };

//     // Favorite / Unfavorite Blog Toggle
//     const toggleFavorite = (id) => {
//         setBlogs((prev) =>
//             prev.map((blog) => (blog.id === id ? { ...blog, isFavorite: !blog.isFavorite } : blog))
//         );
//     };

//     // Toggle Featured Status
//     const toggleFeatured = (id) => {
//         setBlogs((prev) =>
//             prev.map((blog) => (blog.id === id ? { ...blog, featured: !blog.featured } : blog))
//         );
//     };

//     /* ==========================================
//        URL PARAM UPDATERS
//        ========================================== */
//     const updateSearch = (value) => {
//         setSearchParams((prev) => {
//             if (!value) prev.delete("search");
//             else prev.set("search", value);
//             return prev;
//         });
//     };

//     const updateCategory = (value) => {
//         setSearchParams((prev) => {
//             if (value === "all") prev.delete("category");
//             else prev.set("category", value);
//             return prev;
//         });
//     };

//     return {
//         blogs, // The raw un-filtered list (great for accurate dynamic dashboard stats!)
//         filteredBlogs, // The filtered list
//         search,
//         category,
//         updateSearch,
//         updateCategory,
//         addBlog,
//         deleteBlog,
//         updateBlog,
//         toggleFavorite,
//         toggleFeatured
//     };
// }



// import { useSearchParams } from "react-router-dom";
// import { useMemo } from "react";
// import { initialBlogs } from "../data/blogs";

// export function useFilteredBlogs() {
//     const [searchParams, setSearchParams] = useSearchParams();

//     const search = searchParams.get("search") || "";
//     const category = searchParams.get("category") || "all";

//     const filteredBlogs = useMemo(() => {
//         if (!initialBlogs) return [];

//         return initialBlogs.filter((blog) => {
            
//             const searchMatch = blog.title
//                 .toLowerCase()
//                 .includes(search.toLowerCase());

//             const currentCategory = category.toLowerCase();
//             const blogCategory = blog.category ? blog.category.toLowerCase() : "";

//             const categoryMatch = currentCategory === "all" || blogCategory === currentCategory;

//             return searchMatch && categoryMatch;
//         });
//     }, [search, category]);

//     // const updateSearch = value => {
//     //     setSearchParams({
//     //         search: value,
//     //         category,
//     //     });
//     // };

//     // const updateCategory = value => {
//     //     setSearchParams({
//     //         search: search,
//     //         category: value,
//     //     });
//     // };

//     // Action to update search text in URL
//     const updateSearch = (value) => {
//         setSearchParams((prev) => {
//             if (!value) prev.delete("search"); // Clean up URL if empty
//             else prev.set("search", value);
//             return prev;
//         });
//     };

//     // Action to update category in URL
//     const updateCategory = (value) => {
//         setSearchParams((prev) => {
//             if (value === "all") prev.delete("category"); // Clean up URL if 'all'
//             else prev.set("category", value);
//             return prev;
//         });
//     };

//     return { filteredBlogs, search, category, updateSearch, updateCategory };
// }

