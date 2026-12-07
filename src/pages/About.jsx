export default function About() {
    const coreTopics = [
        { name: "React", description: "Component state architecture, hooks, and clean lifecycle management.", color: "bg-blue-50 text-blue-700 border-blue-100" },
        { name: "Redux", description: "Centralized state controllers, store actions, and data synchronization.", color: "bg-purple-50 text-purple-700 border-purple-100" },
        { name: "Node.js", description: "Backend infrastructure environments, processing logic, and fast routing API endpoints.", color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
        { name: "TailwindCSS", description: "Responsive layouts, structural utility properties, and fast UI design workflows.", color: "bg-sky-50 text-sky-700 border-sky-100" },
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Header Structure Area */}
            <div className="text-center max-w-2xl mx-auto mb-12">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl mb-4">
                    About Our Platform
                </h1>
                <p className="text-base text-gray-600 leading-relaxed">
                    BloggoNerd breaks down complex engineering strategies, state utilities, and formatting guidelines into simplified, highly visual, and understandable walkthroughs.
                </p>
            </div>

            {/* Topic Category Showcase Display Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                {coreTopics.map((topic) => (
                    <div 
                        key={topic.name}
                        className="p-5 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                        <span className={`inline-block px-2.5 py-0.5 text-xs font-bold tracking-wide rounded-md border ${topic.color}`}>
                            {topic.name}
                        </span>
                        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                            {topic.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}



// export default function About() {
//     return(
//         <>
//             <h1>About</h1>
//             <p>
//                 BloggoNerd posts the blogs on different technologies and skills, React, Redux, Node, TailwindCSS, etc. in an understandable way.
//             </p>
//         </>
//     );
// }

