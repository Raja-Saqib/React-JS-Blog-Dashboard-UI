import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { initialBlogs } from "../../data/blogs";

// 1. Define the Simulated Async API Thunk
export const fetchBlogs = createAsyncThunk(
    "blogs/fetchBlogs",
    async (_, { rejectWithValue }) => {
        try {
            // Simulate a 1.5-second network database delay
            await new Promise((resolve) => setTimeout(resolve, 1500));
            
            // OPTIONAL: Uncomment the line below to test the error UI boundary!
            // throw new Error("Database server is currently offline.");
            
            return initialBlogs; 
        } catch (error) {
            return rejectWithValue(error.message || "Failed to fetch blogs.");
        }
    }
);

const initialState = {
    items: [],                // Starts empty, filled after fetch
    searchText: "",
    selectedCategory: "all",
    loading: false,           // Monitored by the thunk lifecycle
    error: null,              // Catches thunk rejections
};

const blogSlice = createSlice({
    name: "blogs",
    initialState,
    reducers: {
        addBlog: (state, action) => {
            const newBlog = {
                ...action.payload,
                // id: Date.now(),
                isFavorite: false,
                featured: action.payload.featured || false,
            };
            state.items.unshift(newBlog);
        },
        deleteBlog: (state, action) => {
            state.items = state.items.filter((blog) => blog.id !== action.payload);
        },
        updateBlog: (state, action) => {
            const { id, updatedFields } = action.payload;
            const index = state.items.findIndex((blog) => blog.id === id);
            if (index !== -1) {
                state.items[index] = { ...state.items[index], ...updatedFields };
            }
        },
        toggleFavorite: (state, action) => {
            const index = state.items.findIndex((blog) => blog.id === action.payload);
            if (index !== -1) {
                state.items[index].isFavorite = !state.items[index].isFavorite;
            }
        },
        toggleFeatured: (state, action) => {
            const index = state.items.findIndex((blog) => blog.id === action.payload);
            if (index !== -1) {
                state.items[index].featured = !state.items[index].featured;
            }
        },
        setSearchText: (state, action) => {
            state.searchText = action.payload;
        },
        setSelectedCategory: (state, action) => {
            state.selectedCategory = action.payload;
        },
    },
    // 2. Handle Asynchronous Lifecycles using extraReducers
    extraReducers: (builder) => {
        builder
            .addCase(fetchBlogs.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchBlogs.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchBlogs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "An unexpected error occurred.";
            });
    },
});

export const { 
    addBlog, 
    deleteBlog, 
    updateBlog, 
    toggleFavorite, 
    toggleFeatured,
    setSearchText,
    setSelectedCategory
} = blogSlice.actions;

export default blogSlice.reducer;



// import { createSlice } from "@reduxjs/toolkit";
// import { initialBlogs } from "../../data/blogs"; // Adjusted relative path to slice location

// const initialState = {
//     items: initialBlogs,      // Base dynamic array of all blogs
//     searchText: "",          // Global search query filter state
//     selectedCategory: "all",  // Active filter category track
//     loading: false,          // Loading spinner conditional flag
//     error: null,             // Asynchronous API failure message buffer
// };

// const blogSlice = createSlice({
//     name: "blogs",
//     initialState,
//     reducers: {
//         // --- Core CRUD Operations ---
//         addBlog: (state, action) => {
//             const newBlog = {
//                 ...action.payload,
//                 // id: Date.now(),
//                 isFavorite: false,
//                 featured: action.payload.featured || false,
//             };
//             state.items.unshift(newBlog);
//         },
//         deleteBlog: (state, action) => {
//             const id = action.payload;
//             state.items = state.items.filter((blog) => blog.id !== id);
//         },
//         updateBlog: (state, action) => {
//             const { id, updatedFields } = action.payload;
//             const index = state.items.findIndex((blog) => blog.id === id);
//             if (index !== -1) {
//                 state.items[index] = { ...state.items[index], ...updatedFields };
//             }
//         },
//         toggleFavorite: (state, action) => {
//             const id = action.payload;
//             const index = state.items.findIndex((blog) => blog.id === id);
//             if (index !== -1) {
//                 state.items[index].isFavorite = !state.items[index].isFavorite;
//             }
//         },
//         toggleFeatured: (state, action) => {
//             const id = action.payload;
//             const index = state.items.findIndex((blog) => blog.id === id);
//             if (index !== -1) {
//                 state.items[index].featured = !state.items[index].featured;
//             }
//         },

//         // --- Core Filter Operations ---
//         setSearchText: (state, action) => {
//             state.searchText = action.payload;
//         },
//         setSelectedCategory: (state, action) => {
//             state.selectedCategory = action.payload;
//         },

//         // --- Core Status Monitoring Operations ---
//         setLoading: (state, action) => {
//             state.loading = action.payload;
//         },
//         setError: (state, action) => {
//             state.error = action.payload;
//         },
//     },
// });

// // Export all structural actions for application consumption
// export const { 
//     addBlog, 
//     deleteBlog, 
//     updateBlog, 
//     toggleFavorite, 
//     toggleFeatured,
//     setSearchText,
//     setSelectedCategory,
//     setLoading,
//     setError
// } = blogSlice.actions;

// export default blogSlice.reducer;
