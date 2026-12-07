import React from "react";
import { useFilteredBlogs } from "../hooks/useFilteredBlogs";
import { Star, Edit, Trash, Flash } from "iconoir-react";

export default React.memo(function BlogCard({ 
    id, 
    title, 
    category, 
    author, 
    reading_time, 
    status, 
    isFavorite, 
    onEdit 
}) {
    const { 
        deleteBlog, 
        toggleFavorite, 
        toggleFeatured } = useFilteredBlogs(); // 🎯 Clean Hook API

    return (
        <div className="flex flex-col justify-between p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
            <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                    <h2 className="text-lg font-bold text-gray-800 line-clamp-2">{title}</h2>
                    {isFavorite && (
                        <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-100 rounded-md">
                            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> 
                            Favorite
                        </span>
                    )}
                </div>

                <div className="space-y-1 text-sm text-gray-600">
                    <p><span className="font-medium text-gray-400">Category:</span> <span className="inline-block px-2 py-0.5 text-xs font-semibold text-gray-700 bg-gray-100 rounded">{category}</span></p>
                    <p><span className="font-medium text-gray-400">By:</span> {author}</p>
                    <p><span className="font-medium text-gray-400">Reading Time:</span> {reading_time} mins</p>
                </div>

                {status && (
                    <div className="mt-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 rounded-full">
                            <Flash className="w-3.5 h-3.5 text-blue-500 fill-blue-500" /> 
                            Featured Post
                        </span>
                    </div>
                )}
            </div>
            
            <div className="grid grid-cols-4 gap-1.5 mt-5 pt-4 border-t border-gray-100">
                <button onClick={() => toggleFavorite(id)} title="Toggle Favorite" className={`flex items-center justify-center p-2 border rounded-lg transition-all hover:cursor-pointer ${isFavorite ? "text-amber-600 border-amber-200 bg-amber-50 hover:bg-amber-100" : "text-gray-500 border-gray-200 bg-white hover:bg-gray-50"}`}>
                    <Star className={`w-4 h-4 ${isFavorite ? "fill-amber-500 text-amber-600" : ""}`} />
                </button>
                
                <button onClick={() => toggleFeatured(id)} title="Toggle Featured" className={`flex items-center justify-center p-2 border rounded-lg transition-all hover:cursor-pointer ${status ? "text-blue-600 border-blue-200 bg-blue-50 hover:bg-blue-100" : "text-gray-500 border-gray-200 bg-white hover:bg-gray-50"}`}>
                    <Flash className={`w-4 h-4 ${status ? "fill-blue-500 text-blue-600" : ""}`} />
                </button>

                <button onClick={() => onEdit(id)} title="Edit Post" className="flex items-center justify-center p-2 text-gray-500 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 hover:text-blue-600 transition-all hover:cursor-pointer">
                    <Edit className="w-4 h-4" />
                </button>
                
                <button onClick={() => deleteBlog(id)} title="Delete Post" className="flex items-center justify-center p-2 text-red-500 border border-red-100 rounded-lg bg-red-50 hover:bg-red-100 transition-all hover:cursor-pointer">
                    <Trash className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
});



// import React from "react";
// import { Star, Edit, Trash, Flash } from "iconoir-react";

// export default React.memo(function BlogCard({ 
//     id, 
//     title, 
//     category, 
//     author, 
//     reading_time, 
//     status, 
//     isFavorite,
//     onEdit,
//     onDelete,
//     onToggleFavorite,
//     onToggleFeatured,
// }) {
//     return (
//         <div className="flex flex-col justify-between p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
//             <div>
//                 {/* Title & Badge Layout Row */}
//                 <div className="flex items-start justify-between gap-4 mb-3">
//                     <h2 className="text-lg font-bold text-gray-800 line-clamp-2">
//                         {title}
//                     </h2>
//                     {isFavorite && (
//                         <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-100 rounded-md">
//                             {/* Solid/Filled variant looks great for activated favorite state */}
//                             <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> 
//                             Favorite
//                         </span>
//                     )}
//                 </div>

//                 {/* Metadata Details Grid */}
//                 <div className="space-y-1 text-sm text-gray-600">
//                     <p>
//                         <span className="font-medium text-gray-400">Category:</span>{" "}
//                         <span className="inline-block px-2 py-0.5 text-xs font-semibold tracking-wide text-gray-700 bg-gray-100 rounded">
//                             {category}
//                         </span>
//                     </p>
//                     <p><span className="font-medium text-gray-400">By:</span> {author}</p>
//                     <p><span className="font-medium text-gray-400">Reading Time:</span> {reading_time} mins</p>
//                 </div>

//                 {/* Optional Featured Indicator Placement */}
//                 {status && (
//                     <div className="mt-3">
//                         <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 rounded-full">
//                             <Flash className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
//                             Featured Post
//                         </span>
//                     </div>
//                 )}
//             </div>
            
//             {/* Contextual Action Button Tray */}
//             <div className="grid grid-cols-4 gap-1.5 mt-5 pt-4 border-t border-gray-100">
//                 {/* Favorite Button */}
//                 <button 
//                     onClick={() => onToggleFavorite(id)}
//                     title={isFavorite ? "Unfavorite" : "Favorite"}
//                     className={`flex items-center justify-center p-2 text-xs font-semibold border rounded-lg transition-all duration-200 hover:cursor-pointer ${
//                         isFavorite 
//                             ? "text-amber-600 border-amber-200 bg-amber-50 hover:bg-amber-100" 
//                             : "text-gray-500 border-gray-200 bg-white hover:bg-gray-50"
//                     }`}
//                 >
//                     <Star className={`w-4 h-4 ${isFavorite ? "fill-amber-500 text-amber-600" : ""}`} />
//                 </button>
                
//                 {/* Feature Button */}
//                 <button 
//                     onClick={() => onToggleFeatured(id)}
//                     title="Toggle Featured"
//                     className={`flex items-center justify-center p-2 text-xs font-semibold border rounded-lg transition-all duration-200 hover:cursor-pointer ${
//                         status 
//                             ? "text-blue-600 border-blue-200 bg-blue-50 hover:bg-blue-100" 
//                             : "text-gray-500 border-gray-200 bg-white hover:bg-gray-50"
//                     }`}
//                 >
//                     <Flash className={`w-4 h-4 ${status ? "fill-blue-500 text-blue-600" : ""}`} />
//                 </button>

//                 {/* Edit Button */}
//                 <button 
//                     onClick={() => onEdit(id)}
//                     title="Edit Post"
//                     className="flex items-center justify-center p-2 text-xs font-semibold text-gray-500 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 hover:text-blue-600 hover:border-blue-200 transition-all duration-200 hover:cursor-pointer"
//                 >
//                     <Edit className="w-4 h-4" />
//                 </button>
                
//                 {/* Delete Button */}
//                 <button 
//                     onClick={() => onDelete(id)}
//                     title="Delete Post"
//                     className="flex items-center justify-center p-2 text-xs font-semibold text-red-500 border border-red-100 rounded-lg bg-red-50 hover:bg-red-100 hover:border-red-200 transition-all duration-200 hover:cursor-pointer"
//                 >
//                     <Trash className="w-4 h-4" />
//                 </button>
//             </div>
//         </div>
//     );
// });



// import React from "react";
// import { Star, Edit, Trash, Flash } from "iconoir-react";

// export default React.memo(function BlogCard({ 
//     id, 
//     title, 
//     category, 
//     author, 
//     reading_time, 
//     status, 
//     isFavorite,
//     onEdit,
//     onDelete,
//     onToggleFavorite,
//     onToggleFeatured
// }) {
//     return (
//         <div className="flex flex-col justify-between p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
//             <div>
//                 {/* Title & Badge Layout Row */}
//                 <div className="flex items-start justify-between gap-2 mb-3">
//                     <h2 className="text-lg font-bold text-gray-800 line-clamp-2">
//                         {title}
//                     </h2>
//                     {isFavorite && (
//                         <span className="shrink-0 inline-flex items-center px-2 py-0.5 text-xs font-medium text-amber-800 bg-amber-100 rounded-md">
//                             <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> 
//                             Favorite
//                         </span>
//                     )}
//                 </div>

//                 {/* Metadata Details Grid */}
//                 <div className="space-y-1 text-sm text-gray-600">
//                     <p>
//                         <span className="font-medium text-gray-400">Category:</span>{" "}
//                         <span className="inline-block px-2 py-0.5 text-xs font-semibold tracking-wide text-gray-700 bg-gray-100 rounded">
//                             {category}
//                         </span>
//                     </p>
//                     <p><span className="font-medium text-gray-400">By:</span> {author}</p>
//                     <p><span className="font-medium text-gray-400">Reading Time:</span> {reading_time} mins</p>
//                 </div>

//                 {/* Optional Featured Indicator Placement */}
//                 {status && (
//                     <div className="mt-3">
//                         <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full">
//                             <Flash className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
//                             Featured Post
//                         </span>
//                     </div>
//                 )}
//             </div>
            
//             {/* Contextual Action Button Tray */}
//             <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-gray-100">
//                 <button 
//                     onClick={() => onToggleFavorite(id)}
//                     className={`px-2 py-1.5 text-xs font-semibold border rounded-lg transition-colors duration-200 ${
//                         isFavorite 
//                             ? "text-amber-600 border-amber-200 bg-amber-50 hover:bg-amber-100 hover:cursor-pointer" 
//                             : "text-gray-600 border-gray-200 bg-white hover:bg-gray-50 hover:cursor-pointer"
//                     }`}
//                 >
//                     <Star className={`w-4 h-4 ${isFavorite ? "fill-amber-500 text-amber-600" : ""}`} />
//                 </button>
                
//                 <button 
//                     onClick={() => onToggleFeatured(id)}
//                     className="px-2 py-1.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors duration-200 hover:cursor-pointer"
//                 >
//                     Feature
//                 </button>

//                 <button 
//                     onClick={() => onEdit(id)}
//                     className="px-2 py-1.5 text-xs font-semibold text-blue-600 border border-blue-200 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors duration-200 hover:cursor-pointer"
//                 >
//                     Edit
//                 </button>
                
//                 <button 
//                     onClick={() => onDelete(id)}
//                     className="px-2 py-1.5 text-xs font-semibold text-red-600 border border-red-200 rounded-lg bg-red-50 hover:bg-red-100 transition-colors duration-200 hover:cursor-pointer"
//                 >
//                     Delete
//                 </button>
//             </div>
//         </div>
//     );
// });


// import React from "react";

// // Added your new dynamic state control items to the destructuring list
// export default React.memo(function BlogCard({ 
//     id, 
//     title, 
//     category, 
//     author, 
//     reading_time, 
//     status, 
//     isFavorite,
//     onDelete,
//     onToggleFavorite,
//     onToggleFeatured
// }) {
//     return (
//         <div>
//             <h2>{title} {isFavorite ? <mark>Favorite</mark> : ""}</h2>
//             <p>Category: {category}</p>
//             <p>By {author}</p>
//             <p>Reading Time: {reading_time} mins</p>
//             {status ? <mark>Featured</mark> : ""}
            
//             {/* Action Buttons */}
//             <div>
//                 <button onClick={() => onToggleFavorite(id)}>
//                     {isFavorite ? "Unfavorite" : "Favorite"}
//                 </button>
//                 <button onClick={() => onToggleFeatured(id)}>
//                     Toggle Featured
//                 </button>
//                 <button onClick={() => onDelete(id)}>
//                     Delete
//                 </button>
//             </div>
//         </div>
//     );
// });



// import React from "react";

// // Added your new dynamic state control items to the destructuring list
// export default React.memo(function BlogCard({ 
//     id, 
//     title, 
//     category, 
//     author, 
//     reading_time, 
//     status, 
//     isFavorite,
//     onDelete,
//     onToggleFavorite,
//     onToggleFeatured
// }) {
//     return (
//         <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
//             <h2>{title} {isFavorite ? "⭐" : ""}</h2>
//             <p>Category: {category}</p>
//             <p>By {author}</p>
//             <p>Reading Time: {reading_time} mins</p>
//             <p>Featured: {status ? "Yes" : "No"}</p>
            
//             {/* Action Buttons */}
//             <div>
//                 <button onClick={() => onToggleFavorite(id)}>
//                     {isFavorite ? "Unfavorite" : "Favorite"}
//                 </button>
//                 <button onClick={() => onToggleFeatured(id)}>
//                     Toggle Featured
//                 </button>
//                 <button onClick={() => onDelete(id)} style={{ color: "red" }}>
//                     Delete
//                 </button>
//             </div>
//         </div>
//     );
// });



// import { React } from "react";

// export default React.memo(function BlogCard({ title, category, author, reading_time, status }) {
//     return (
//         <div>
//             <h2>{title}</h2>
//             <p>{category}</p>
//             <p>By {author}</p>
//             <p>Reading Time: {reading_time}</p>
//             {status ? <p>Featured: Yes</p> : <p>Featured: No</p>}
//         </div>
//     );
// });

