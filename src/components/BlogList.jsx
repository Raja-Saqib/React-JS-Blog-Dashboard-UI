import BlogCard from "./BlogCard";

export default function BlogList({ blogs, onDelete, onToggleFavorite, onToggleFeatured, onEdit }) {
    if (blogs.length === 0) {
        return (
            <div className="py-12 text-center border-2 border-dashed border-gray-200 rounded-xl">
                <p className="text-gray-500 font-medium">No blogs found matching your filters.</p>
                <p className="text-sm text-gray-400 mt-1">Try clearing out your search input or shifting categories.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
                <BlogCard
                    key={blog.id}  
                    id={blog.id}
                    title={blog.title} 
                    category={blog.category} 
                    author={blog.author} 
                    reading_time={blog.readingTime} 
                    status={blog.featured} 
                    isFavorite={blog.isFavorite}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onToggleFavorite={onToggleFavorite}
                    onToggleFeatured={onToggleFeatured}
                />
            ))}
        </div>
    );
}



// import BlogCard from "./BlogCard";

// export default function BlogList({ blogs, onDelete, onToggleFavorite, onToggleFeatured }) {
//     return (
//         <div>
//             {blogs.map((blog) => (
//                 <BlogCard
//                     key={blog.id}  
//                     id={blog.id}
//                     title={blog.title} 
//                     category={blog.category} 
//                     author={blog.author} 
//                     reading_time={blog.readingTime} 
//                     status={blog.featured} 
//                     isFavorite={blog.isFavorite}
//                     onDelete={onDelete}
//                     onToggleFavorite={onToggleFavorite}
//                     onToggleFeatured={onToggleFeatured}
//                 />
//             ))}
//         </div>
//     );
// }



// import BlogCard from "./BlogCard";

// export default function BlogList({blogs}) {
//     return (
//         <div>
//             {blogs.map((blog) => (
//                 <BlogCard
//                     key={blog.id}  
//                     title={blog.title} 
//                     category={blog.category} 
//                     author={blog.author} 
//                     reading_time={blog.readingTime} 
//                     status={blog.featured} 
//                 />
//             ))}
//         </div>
//     );
// }

