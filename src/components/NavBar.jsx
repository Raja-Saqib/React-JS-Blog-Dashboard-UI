import { NavLink } from "react-router-dom";

export default function NavBar() {
    const linkStyles = ({ isActive }) => 
        `px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
            isActive 
                ? "text-blue-600 bg-blue-50" 
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
        }`;

    return (
        <nav className="flex items-center gap-2">
            <NavLink to="/" className={linkStyles}>
                Home
            </NavLink>
            <NavLink to="/blogs" className={linkStyles}>
                Blogs
            </NavLink>
            <NavLink to="/about" className={linkStyles}>
                About
            </NavLink>
        </nav>
    );
}


// import { NavLink } from "react-router-dom";

// export default function NavBar() {
//     return(
//         <nav className="flex gap-4 border">
//             <NavLink to="/">Home</NavLink>
//             <NavLink to="/blogs">Blogs</NavLink>
//             <NavLink to="/about">About</NavLink>
//         </nav>
//     );
// }

