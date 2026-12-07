import { useEffect, useRef } from "react";
import { useFilteredBlogs } from "../hooks/useFilteredBlogs";

export default function SearchBar() {
    const searchRef = useRef(null);
    const { search, updateSearch } = useFilteredBlogs(); // 🎯 Clean Hook API

    useEffect(() => {
        searchRef.current.focus();
    }, []);

    return (
        <div className="w-full">
            <input 
                type="text" 
                name="search" 
                ref={searchRef} 
                placeholder="Search blogs..." 
                value={search} 
                onChange={(e) => updateSearch(e.target.value)}
                className="w-full px-4 py-2 text-sm text-gray-800 placeholder-gray-400 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
            />
        </div>
    );
}



// import { useEffect, useRef } from "react";

// export default function SearchBar({ search, onSearchChange }) {
//     const searchRef = useRef(null);

//     useEffect(() => {
//         searchRef.current.focus();
//     }, []);

//     return (
//         <div className="w-full">
//             <input 
//                 type="text" 
//                 name="search" 
//                 ref={searchRef} 
//                 placeholder="Search blogs..." 
//                 value={search} 
//                 onChange={(e) => onSearchChange(e.target.value)}
//                 className="w-full px-4 py-2 text-sm text-gray-800 placeholder-gray-400 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
//             />
//         </div>
//     );
// }


// import { useEffect, useRef } from "react";

// export default function SearchBar({ search, onSearchChange }) {
//     const searchRef = useRef(null);

//     useEffect(() => {
//         searchRef.current.focus();
//     }, []);
//     return (
//         <div>
//             <input 
//                 type="text" 
//                 name="search" 
//                 ref={searchRef} 
//                 placeholder="Search..." 
//                 value={search} // Keep the text box synced with the URL
//                 onChange={(e) => onSearchChange(e.target.value)} // Trigger the hook update
//             />
//         </div>
//     );
// }

