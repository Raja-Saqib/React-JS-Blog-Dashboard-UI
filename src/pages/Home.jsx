import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            {/* Visual Welcome Pill */}
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-blue-700 bg-blue-50 uppercase mb-4 animate-fade-in">
                Welcome to the Nerd Space
            </span>
            
            {/* Main Hero Header */}
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
                Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">BloggoNerd</span>
            </h1>
            
            {/* Descriptive Body */}
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
                A friendly developer-focused playground posting clear, insightful, and accessible blogs across various tech stack niches.
            </p>

            {/* Quick Action Navigation Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                    to="/blogs" 
                    className="w-full sm:w-auto px-6 py-3 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 text-center hover:cursor-pointer"
                >
                    Explore Dashboard
                </Link>
                <Link 
                    to="/about" 
                    className="w-full sm:w-auto px-6 py-3 text-base font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl shadow-sm transition-all duration-200 text-center hover:cursor-pointer"
                >
                    Learn More About Us
                </Link>
            </div>
        </div>
    );
}


// export default function Home() {
//     return(
//         <>
//             <h1>Welcome to BloggoNerd</h1>
//             <p>
//                 BloggoNerd, a friendly blog site, that posts the blogs on different niche tech topics.
//             </p>
//         </>
//     );
// }

