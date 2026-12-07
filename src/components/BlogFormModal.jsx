import { useState, useEffect } from "react";
import { PagePlus, EditPencil, Xmark } from "iconoir-react";

export default function BlogFormModal({ isOpen, onClose, onSubmit, editingBlog }) {
    const [id, setId] = useState("");
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("react");
    const [author, setAuthor] = useState("");
    const [readingTime, setReadingTime] = useState("");
    const [featured, setFeatured] = useState(false);

    useEffect(() => {
        if (editingBlog) {
            setId(editingBlog.id || "");
            setTitle(editingBlog.title || "");
            setCategory(editingBlog.category?.toLowerCase() || "react");
            setAuthor(editingBlog.author || "");
            setReadingTime(editingBlog.readingTime || "");
            setFeatured(editingBlog.featured || false);
        } else {
            setId("");
            setTitle("");
            setCategory("react");
            setAuthor("");
            setReadingTime("");
            setFeatured(false);
        }
    }, [editingBlog, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!id || !title || !author || !readingTime) return alert("Please fill out all required fields.");

        onSubmit({
            id: Number(id),
            title,
            category: category.charAt(0).toUpperCase() + category.slice(1),
            author,
            readingTime: Number(readingTime),
            featured
        });
        
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transform transition-all animate-fade-in">
                
                {/* Modal Title Banner with Iconoir Vectors */}
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        {editingBlog ? (
                            <>
                                <EditPencil className="w-5 h-5 text-blue-500" />
                                <span>Update Article Details</span>
                            </>
                        ) : (
                            <>
                                <PagePlus className="w-5 h-5 text-blue-600" />
                                <span>Create New Blog Post</span>
                            </>
                        )}
                    </h3>
                    <button 
                        onClick={onClose} 
                        title="Close form"
                        className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-100 transition-all hover:cursor-pointer"
                    >
                        <Xmark className="w-5 h-5" />
                    </button>
                </div>

                {/* Form Elements */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                            Blog ID *
                        </label>
                        <input 
                            type="text"
                            placeholder="e.g., 5"
                            value={id}
                            onChange={(e) => setId(e.target.value)}
                            className="w-full px-3 py-2 text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                            Blog Title *
                        </label>
                        <input 
                            type="text"
                            placeholder="e.g., Mastering React Context API"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-3 py-2 text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                                Author Name *
                            </label>
                            <input 
                                type="text"
                                placeholder="e.g., Jane Doe"
                                value={author}
                                onChange={(e) => setAuthor(e.target.value)}
                                className="w-full px-3 py-2 text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                                Reading Time (mins) *
                            </label>
                            <input 
                                type="number"
                                placeholder="e.g., 5"
                                min="1"
                                value={readingTime}
                                onChange={(e) => setReadingTime(e.target.value)}
                                className="w-full px-3 py-2 text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                            Category Selection
                        </label>
                        <select 
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="block w-full px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer"
                        >
                            <option value="react">React</option>
                            <option value="redux">Redux</option>
                            <option value="node">Node</option>
                            <option value="tailwind">Tailwind</option>
                        </select>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <input 
                            type="checkbox" 
                            id="featured-checkbox"
                            checked={featured}
                            onChange={(e) => setFeatured(e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                        />
                        <label htmlFor="featured-checkbox" className="text-sm font-medium text-gray-600 cursor-pointer select-none">
                            Mark this article as a Featured Post
                        </label>
                    </div>

                    {/* Action Triggers */}
                    <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
                        <button 
                            type="button" 
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors hover:cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors hover:cursor-pointer"
                        >
                            {editingBlog ? "Save Changes" : "Create Post"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}


// import { useState, useEffect } from "react";

// export default function BlogFormModal({ isOpen, onClose, onSubmit, editingBlog }) {
//     // Synchronize form states
//     const [title, setTitle] = useState("");
//     const [category, setCategory] = useState("react");
//     const [author, setAuthor] = useState("");
//     const [readingTime, setReadingTime] = useState("");
//     const [featured, setFeatured] = useState(false);

//     // If an editingBlog prop arrives, populate fields (Edit Mode). Otherwise, clear fields (Add Mode).
//     useEffect(() => {
//         if (editingBlog) {
//             setTitle(editingBlog.title || "");
//             setCategory(editingBlog.category?.toLowerCase() || "react");
//             setAuthor(editingBlog.author || "");
//             setReadingTime(editingBlog.readingTime || "");
//             setFeatured(editingBlog.featured || false);
//         } else {
//             setTitle("");
//             setCategory("react");
//             setAuthor("");
//             setReadingTime("");
//             setFeatured(false);
//         }
//     }, [editingBlog, isOpen]);

//     if (!isOpen) return null;

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         if (!title || !author || !readingTime) return alert("Please fill out all required fields.");

//         onSubmit({
//             title,
//             category: category.charAt(0).toUpperCase() + category.slice(1), // Capitalize first letter
//             author,
//             readingTime: Number(readingTime),
//             featured
//         });
        
//         onClose(); // Automatically close the modal after submitting
//     };

//     return (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
//             <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transform transition-all animate-fade-in">
                
//                 {/* Modal Title Banner */}
//                 <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
//                     <h3 className="text-lg font-bold text-gray-900">
//                         {editingBlog ? "⚡ Update Article Details" : "✍️ Create New Blog Post"}
//                     </h3>
//                     <button 
//                         onClick={onClose} 
//                         className="text-gray-400 hover:text-gray-600 text-xl font-semibold transition-colors hover:cursor-pointer"
//                     >
//                         &times;
//                     </button>
//                 </div>

//                 {/* Form Elements */}
//                 <form onSubmit={handleSubmit} className="p-6 space-y-4">
//                     <div>
//                         <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
//                             Blog Title *
//                         </label>
//                         <input 
//                             type="text"
//                             placeholder="e.g., Mastering React Context API"
//                             value={title}
//                             onChange={(e) => setTitle(e.target.value)}
//                             className="w-full px-3 py-2 text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//                             required
//                         />
//                     </div>

//                     <div className="grid grid-cols-2 gap-4">
//                         <div>
//                             <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
//                                 Author Name *
//                             </label>
//                             <input 
//                                 type="text"
//                                 placeholder="e.g., John Doe"
//                                 value={author}
//                                 onChange={(e) => setAuthor(e.target.value)}
//                                 className="w-full px-3 py-2 text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//                                 required
//                             />
//                         </div>

//                         <div>
//                             <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
//                                 Reading Time (mins) *
//                             </label>
//                             <input 
//                                 type="number"
//                                 placeholder="e.g., 5"
//                                 min="1"
//                                 value={readingTime}
//                                 onChange={(e) => setReadingTime(e.target.value)}
//                                 className="w-full px-3 py-2 text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//                                 required
//                             />
//                         </div>
//                     </div>

//                     <div>
//                         <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
//                             Category Selection
//                         </label>
//                         <select 
//                             value={category}
//                             onChange={(e) => setCategory(e.target.value)}
//                             className="block w-full px-3 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all cursor-pointer"
//                         >
//                             <option value="react">React</option>
//                             <option value="redux">Redux</option>
//                             <option value="node">Node</option>
//                             <option value="tailwind">Tailwind</option>
//                         </select>
//                     </div>

//                     <div className="flex items-center gap-3 pt-2">
//                         <input 
//                             type="checkbox" 
//                             id="featured-checkbox"
//                             checked={featured}
//                             onChange={(e) => setFeatured(e.target.checked)}
//                             className="w-4 height-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
//                         />
//                         <label htmlFor="featured-checkbox" className="text-sm font-medium text-gray-600 cursor-pointer select-none">
//                             Mark this article as a Featured Post
//                         </label>
//                     </div>

//                     {/* Action Triggers */}
//                     <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
//                         <button 
//                             type="button" 
//                             onClick={onClose}
//                             className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors hover:cursor-pointer"
//                         >
//                             Cancel
//                         </button>
//                         <button 
//                             type="submit"
//                             className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors hover:cursor-pointer"
//                         >
//                             {editingBlog ? "Save Changes" : "Create Post"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// }
