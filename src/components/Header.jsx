import SearchBar from "./SearchBar";
import BlogLogo from "./BlogLogo";
import NavBar from "./NavBar";

export default function Header({ search, onSearchChange }) {
    return (
        <header className="flex flex-col md:flex-row items-center justify-between p-4 gap-4 md:gap-0 border-b border-gray-200 bg-white w-full">
            {/* Logo Grouping - Centered on mobile, aligned left on desktop */}
            <div className="flex items-center gap-3">
                <BlogLogo />
                <span className="text-xl font-bold text-slate-800 tracking-tight">BloggoNerd</span>
            </div>

            {/* Search Bar Container - Full width on mobile, bounded maximum width on desktop */}
            <div className="w-full md:flex-1 md:max-w-md md:mx-6">
                <SearchBar search={search} onSearchChange={onSearchChange} />
            </div>

            {/* Navigation Bar Container - Adapts spacing automatically */}
            <div className="w-full md:w-auto flex justify-center md:justify-end">
                <NavBar />
            </div>
        </header>
    );
}


// import SearchBar from "./SearchBar";
// import BlogLogo from "./BlogLogo";
// import NavBar from "./NavBar";

// export default function Header({ search, onSearchChange }) {
//     return (
//         <header className="flex items-center justify-between p-4 border-b border-gray-200">
//             {/* Logo Grouping */}
//             <div className="flex items-center gap-3">
//                 <BlogLogo />
//                 <span className="text-xl font-bold text-slate-800">BloggoNerd</span>
//             </div>

//             {/* Controlled Search Bar Container */}
//             <div className="flex-1 max-w-md mx-6">
//                 <SearchBar search={search} onSearchChange={onSearchChange} />
//             </div>

//             {/* Navigation Element Links */}
//             <div>
//                 <NavBar />
//             </div>
//         </header>
//     );
// }



// import SearchBar from "./SearchBar";
// import BlogLogo from "./BlogLogo";
// import NavBar from "./NavBar";

// export default function Header({ search, onSearchChange }) {
//     return (
//         <header className="flex">
//             <div className="flex">
//                 <BlogLogo />
//                 <span>BloggoNerd</span>
//             </div>
//             <div>
//                 {/* Controlled Search Bar */}
//                 <SearchBar search={search} onSearchChange={onSearchChange} />
//             </div>
//             <div>
//                 <NavBar />
//             </div>
//         </header>
//     );
// }

