export default function BlogStats({ blogs }) {
    const totalPosts = blogs.length;
    const averageReadTime = totalPosts > 0 
        ? (blogs.reduce((sum, blog) => sum + blog.readingTime, 0) / totalPosts).toFixed(1)
        : 0;

    return (
        <div className="grid grid-cols-2 gap-4 p-4 my-6 bg-white border border-gray-100 rounded-xl shadow-sm">
            <div className="flex flex-col p-3 bg-blue-50/50 rounded-lg">
                <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
                    Total Posts
                </span>
                <span className="mt-1 text-2xl font-bold text-gray-800">
                    {totalPosts}
                </span>
            </div>
            
            <div className="flex flex-col p-3 bg-emerald-50/50 rounded-lg">
                <span className="text-xs font-semibold tracking-wider text-emerald-600 uppercase">
                    Avg. Read Time
                </span>
                <span className="mt-1 text-2xl font-bold text-gray-800">
                    {averageReadTime} <span className="text-sm font-normal text-gray-500">mins</span>
                </span>
            </div>
        </div>
    );
}


// export default function BlogStats({blogs}) {
//     const totalPosts = blogs.length;
//     // const averageReadTime = 
//     //     blogs.reduce((sum, blog) => sum + blog.readingTime, 0) / totalPosts;
//     const averageReadTime = totalPosts > 0 
//         ? (blogs.reduce((sum, blog) => sum + blog.readingTime, 0) / totalPosts).toFixed(1)
//         : 0;
//     return (
//         <div>
//             <span>Total Posts: {totalPosts} </span>
//             <span>Average Reading Time: {averageReadTime} </span>
//         </div>
//     );
// }