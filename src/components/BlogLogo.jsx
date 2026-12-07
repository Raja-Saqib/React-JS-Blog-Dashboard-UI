export default function BlogLogo() {
    return (
        <div style={{ width: "45px", height: "45px", borderRadius: "50%", overflow: "hidden" }}>
            <svg xmlns="http://w3.org" viewBox="100 100 600 600" width="100%" height="100%">
                {/* Definitions for gradients and clipping paths */}
                <defs>
                    {/* Background Circle Gradient */}
                    <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                        <stop offset="0%" stopColor="#E3F2FD" />
                        <stop offset="100%" stopColor="#C8E6C9" stopOpacity="0.6" />
                    </radialGradient>
                    
                    {/* Screen Content Clip */}
                    <clipPath id="screenClip">
                        <rect x="420" y="345" width="90" height="65" rx="4" />
                    </clipPath>
                </defs>

                {/* Expanded Solid Background Circle to cover the viewing grid area */}
                <circle cx="400" cy="400" r="400" fill="url(#bgGrad)" />

                {/* ==================== BACKGROUND ELEMENTS ==================== */}
                {/* Speech Bubble */}
                <path d="M 440 230 C 440 207.9 457.9 190 480 190 C 502.1 190 520 207.9 520 230 C 520 243.8 513 255.9 502.2 263.1 L 508 275 L 493.5 268.3 C 489.2 269.4 484.7 270 480 270 C 457.9 270 440 252.1 440 230 Z" 
                        fill="#FFFFFF" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

                {/* Speech Bubble Dots */}
                <circle cx="465" cy="230" r="5" fill="#475569" />
                <circle cx="480" cy="230" r="5" fill="#475569" />
                <circle cx="495" cy="230" r="5" fill="#475569" />

                {/* Floating Pencil */}
                <g transform="translate(510, 180) rotate(45)">
                    <path d="M 0 0 L 50 0 L 50 20 L 0 20 Z" fill="#3B82F6" stroke="#1E293B" strokeWidth="8" strokeLinejoin="round"/>
                    <polygon points="0,0 -20,10 0,20" fill="#FDE047" stroke="#1E293B" strokeWidth="8" strokeLinejoin="round"/>
                    <polygon points="-10,5 -20,10 -10,15" fill="#1E293B" />
                    <path d="M 50 0 L 65 0 L 65 20 L 50 20 Z" fill="#F43F5E" stroke="#1E293B" strokeWidth="8" strokeLinejoin="round"/>
                    <rect x="45" y="0" width="5" height="20" fill="#94A3B8" stroke="#1E293B" strokeWidth="8" />
                </g>

                {/* ==================== CHARACTER ==================== */}
                {/* Chair Back */}
                <path d="M 270 440 L 270 560" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
                <path d="M 290 420 L 260 420 C 248.9 420 240 428.9 240 440 L 240 540 C 240 551.1 248.9 560 260 560 L 270 560" 
                        fill="#94A3B8" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

                {/* Legs / Lower Body */}
                <path d="M 310 580 L 430 580" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />
                <path d="M 300 550 C 300 580 340 590 390 590 L 430 590" fill="#0F172A" />
                
                {/* Blue Shirt / Main Torso */}
                <path d="M 300 550 L 300 440 C 300 410 330 380 360 380 C 390 380 410 410 410 450 L 410 550 Z" 
                        fill="#2563EB" stroke="#1E293B" strokeWidth="8" strokeLinejoin="round" />

                {/* Neck */}
                <rect x="335" y="340" width="30" height="50" rx="5" fill="#FDBA74" stroke="#1E293B" strokeWidth="8" />

                {/* Head & Face */}
                <path d="M 310 290 C 310 240 390 240 390 290 C 390 340 310 340 310 290 Z" 
                        fill="#FDBA74" stroke="#1E293B" strokeWidth="8" strokeLinejoin="round" />

                {/* Ear */}
                <circle cx="310" cy="295" r="10" fill="#FDBA74" stroke="#1E293B" strokeWidth="8" />

                {/* Hair */}
                <path d="M 305 280 C 295 270 300 230 330 220 C 360 210 400 230 395 270 C 390 250 370 240 350 245 C 330 250 320 260 315 280 Z" 
                        fill="#78350F" stroke="#1E293B" strokeWidth="8" strokeLinejoin="round" />
                <path d="M 395 270 C 405 275 400 295 390 295" fill="#78350F" stroke="#1E293B" strokeWidth="8" />

                {/* Eye */}
                <circle cx="360" cy="285" r="5" fill="#1E293B" />

                {/* Eyebrow */}
                <path d="M 350 273 Q 360 268 368 275" stroke="#1E293B" strokeWidth="4" fill="none" strokeLinecap="round" />

                {/* Smile */}
                <path d="M 350 310 Q 365 325 375 305" stroke="#1E293B" strokeWidth="5" fill="none" strokeLinecap="round" />

                {/* Shirt Collar */}
                <polygon points="335,380 350,400 365,380" fill="#1D4ED8" stroke="#1E293B" strokeWidth="6" strokeLinejoin="round" />

                {/* Left Arm & Hand */}
                <path d="M 380 435 Q 430 435 470 475" stroke="#1D4ED8" strokeWidth="36" strokeLinecap="round" fill="none" />
                <path d="M 380 435 Q 430 435 470 475" stroke="#2563EB" strokeWidth="28" strokeLinecap="round" fill="none" />
                <path d="M 455 460 L 465 470" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />
                <ellipse cx="475" cy="480" rx="12" ry="8" fill="#FDBA74" stroke="#1E293B" strokeWidth="8" />

                {/* ==================== DESK & LAPTOP ==================== */}
                {/* Desk Top */}
                <path d="M 380 520 L 610 520" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
                <rect x="390" y="520" width="210" height="20" fill="#D97706" stroke="#1E293B" strokeWidth="8" strokeLinejoin="round" />
                
                {/* Desk Legs */}
                <line x1="410" y1="540" x2="410" y2="610" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
                <line x1="580" y1="540" x2="580" y2="610" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />

                {/* Laptop Base */}
                <path d="M 405 510 L 535 510 C 540 510 545 514 540 518 L 525 520 L 415 520 Z" 
                        fill="#94A3B8" stroke="#1E293B" strokeWidth="8" strokeLinejoin="round" />

                {/* Laptop Screen (Open) */}
                <rect x="410" y="335" width="110" height="85" rx="8" fill="#64748B" stroke="#1E293B" strokeWidth="8" strokeLinejoin="round" />
                <rect x="420" y="345" width="90" height="65" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="6" />
                
                {/* UI Code Content Mockup */}
                <g clipPath="url(#screenClip)">
                    <rect x="420" y="345" width="90" height="15" fill="#E2E8F0" />
                    <circle cx="426" cy="352.5" r="2" fill="#EF4444" />
                    <circle cx="432" cy="352.5" r="2" fill="#F59E0B" />
                    <circle cx="438" cy="352.5" r="2" fill="#10B981" />
                    <text x="445" y="356" fontFamily="sans-serif" fontSize="8" fontWeight="bold" fill="#475569">BLOG</text>
                    <rect x="426" y="368" width="55" height="6" rx="2" fill="#3B82F6" />
                    <rect x="426" y="380" width="78" height="3" rx="1.5" fill="#94A3B8" />
                    <rect x="426" y="387" width="68" height="3" rx="1.5" fill="#94A3B8" />
                    <rect x="426" y="394" width="74" height="3" rx="1.5" fill="#94A3B8" />
                    <rect x="426" y="394" width="74" height="3" rx="1.5" fill="#94A3B8" />
                    <rect x="488" y="366" width="16" height="10" rx="1" fill="#C8E6C9" />
                </g>

                {/* Right Arm & Hand */}
                <path d="M 370 450 Q 420 460 490 495" stroke="#1D4ED8" strokeWidth="36" strokeLinecap="round" fill="none" />
                <path d="M 370 450 Q 420 460 490 495" stroke="#2563EB" strokeWidth="28" strokeLinecap="round" fill="none" />
                <path d="M 470 478 L 480 492" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />
                <ellipse cx="498" cy="502" rx="12" ry="8" fill="#FDBA74" stroke="#1E293B" strokeWidth="8" />
            </svg>
        </div>
    );
}




// export default function BlogLogo() {
//     return (
//         <>
//             <svg xmlns="http://w3.org" viewBox="0 0 800 800" width="100%" height="100%">

//                 {/* Definitions for gradients and clipping paths  */}
//                 <defs>

//                     {/* Background Circle Gradient  */}
//                     <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
//                     <stop offset="0%" stop-color="#E3F2FD" />
//                     <stop offset="100%" stop-color="#C8E6C9" stop-opacity="0.3" />
//                     </radialGradient>
                    
//                     {/* Screen Content Clip  */}
//                     <clipPath id="screenClip">
//                     <rect x="420" y="345" width="90" height="65" rx="4" />
//                     </clipPath>

//                 </defs>

//                 {/* Soft Background Circle  */}
//                 <circle cx="400" cy="400" r="280" fill="url(#bgGrad)" />

//                 {/* ==================== BACKGROUND ELEMENTS ====================  */}

//                 {/* Speech Bubble  */}
//                 <path d="M 440 230 C 440 207.9 457.9 190 480 190 C 502.1 190 520 207.9 520 230 C 520 243.8 513 255.9 502.2 263.1 L 508 275 L 493.5 268.3 C 489.2 269.4 484.7 270 480 270 C 457.9 270 440 252.1 440 230 Z" 
//                         fill="#FFFFFF" stroke="#1E293B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />

//                 {/* Speech Bubble Dots  */}
//                 <circle cx="465" cy="230" r="5" fill="#475569" />
//                 <circle cx="480" cy="230" r="5" fill="#475569" />
//                 <circle cx="495" cy="230" r="5" fill="#475569" />

//                 {/* Floating Pencil  */}
//                 <g transform="translate(510, 180) rotate(45)">
//                     {/* Pencil Body  */}
//                     <path d="M 0 0 L 50 0 L 50 20 L 0 20 Z" fill="#3B82F6" stroke="#1E293B" stroke-width="8" stroke-linejoin="round"/>

//                     {/* Pencil Tip (Wood)  */}
//                     <polygon points="0,0 -20,10 0,20" fill="#FDE047" stroke="#1E293B" stroke-width="8" stroke-linejoin="round"/>

//                     {/* Lead Tip  */}
//                     <polygon points="-10,5 -20,10 -10,15" fill="#1E293B" />

//                     {/* Eraser  */}
//                     <path d="M 50 0 L 65 0 L 65 20 L 50 20 Z" fill="#F43F5E" stroke="#1E293B" stroke-width="8" stroke-linejoin="round"/>

//                     {/* Metallic Band  */}
//                     <rect x="45" y="0" width="5" height="20" fill="#94A3B8" stroke="#1E293B" stroke-width="8" />

//                 </g>

//                 {/* ==================== CHARACTER ====================  */}

//                 {/* Chair Back  */}
//                 <path d="M 270 440 L 270 560" stroke="#1E293B" stroke-width="12" stroke-linecap="round" />
//                 <path d="M 290 420 L 260 420 C 248.9 420 240 428.9 240 440 L 240 540 C 240 551.1 248.9 560 260 560 L 270 560" 
//                         fill="#94A3B8" stroke="#1E293B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />

//                 {/* Character Body / Torso  */}

//                 {/* Legs / Lower Body  */}
//                 <path d="M 310 580 L 430 580" stroke="#1E293B" stroke-width="8" stroke-linecap="round" />
//                 <path d="M 300 550 C 300 580 340 590 390 590 L 430 590" fill="#0F172A" />
                
//                 {/* Blue Shirt / Main Torso  */}
//                 <path d="M 300 550 L 300 440 C 300 410 330 380 360 380 C 390 380 410 410 410 450 L 410 550 Z" 
//                         fill="#2563EB" stroke="#1E293B" stroke-width="8" stroke-linejoin="round" />

//                 {/* Neck  */}
//                 <rect x="335" y="340" width="30" height="50" rx="5" fill="#FDBA74" stroke="#1E293B" stroke-width="8" />

//                 {/* Head & Face  */}
//                 <path d="M 310 290 C 310 240 390 240 390 290 C 390 340 310 340 310 290 Z" 
//                         fill="#FDBA74" stroke="#1E293B" stroke-width="8" stroke-linejoin="round" />

//                 {/* Ear  */}
//                 <circle cx="310" cy="295" r="10" fill="#FDBA74" stroke="#1E293B" stroke-width="8" />

//                 {/* Hair  */}
//                 <path d="M 305 280 C 295 270 300 230 330 220 C 360 210 400 230 395 270 C 390 250 370 240 350 245 C 330 250 320 260 315 280 Z" 
//                         fill="#78350F" stroke="#1E293B" stroke-width="8" stroke-linejoin="round" />
//                 <path d="M 395 270 C 405 275 400 295 390 295" fill="#78350F" stroke="#1E293B" stroke-width="8" />

//                 {/* Facial Features  */}

//                 {/* Eye  */}
//                 <circle cx="360" cy="285" r="5" fill="#1E293B" />

//                 {/* Eyebrow  */}
//                 <path d="M 350 273 Q 360 268 368 275" stroke="#1E293B" stroke-width="4" fill="none" stroke-linecap="round" />

//                 {/* Smile  */}
//                 <path d="M 350 310 Q 365 325 375 305" stroke="#1E293B" stroke-width="5" fill="none" stroke-linecap="round" />

//                 {/* Shirt Collar  */}
//                 <polygon points="335,380 350,400 365,380" fill="#1D4ED8" stroke="#1E293B" stroke-width="6" stroke-linejoin="round" />

//                 {/* Left Arm & Hand (Typing)  */}
//                 <path d="M 380 435 Q 430 435 470 475" stroke="#1D4ED8" stroke-width="36" stroke-linecap="round" fill="none" />
//                 <path d="M 380 435 Q 430 435 470 475" stroke="#2563EB" stroke-width="28" stroke-linecap="round" fill="none" />

//                 {/* Left Hand Sleeve Line  */}
//                 <path d="M 455 460 L 465 470" stroke="#1E293B" stroke-width="8" stroke-linecap="round" />

//                 {/* Left Hand Fingers  */}
//                 <ellipse cx="475" cy="480" rx="12" ry="8" fill="#FDBA74" stroke="#1E293B" stroke-width="8" />

//                 {/* ==================== DESK & LAPTOP ====================  */}

//                 {/* Desk Top  */}
//                 <path d="M 380 520 L 610 520" stroke="#1E293B" stroke-width="12" stroke-linecap="round" />
//                 <rect x="390" y="520" width="210" height="20" fill="#D97706" stroke="#1E293B" stroke-width="8" stroke-linejoin="round" />
                
//                 {/* Desk Legs  */}
//                 <line x1="410" y1="540" x2="410" y2="610" stroke="#1E293B" stroke-width="12" stroke-linecap="round" />
//                 <line x1="580" y1="540" x2="580" y2="610" stroke="#1E293B" stroke-width="12" stroke-linecap="round" />

//                 {/* Laptop Base  */}
//                 <path d="M 405 510 L 535 510 C 540 510 545 514 540 518 L 525 520 L 415 520 Z" 
//                         fill="#94A3B8" stroke="#1E293B" stroke-width="8" stroke-linejoin="round" />

//                 {/* Laptop Screen (Open)  */}

//                 {/* Screen Back Structure  */}
//                 <rect x="410" y="335" width="110" height="85" rx="8" fill="#64748B" stroke="#1E293B" stroke-width="8" stroke-linejoin="round" />

//                 {/* Inner Screen Glass  */}
//                 <rect x="420" y="345" width="90" height="65" rx="4" fill="#FFFFFF" stroke="#1E293B" stroke-width="6" />
                
//                 {/* UI Code / Content Mockup inside Screen  */}
//                 <g clip-path="url(#screenClip)">
//                     {/* Browser Header Bar  */}
//                     <rect x="420" y="345" width="90" height="15" fill="#E2E8F0" />
//                     <circle cx="426" cy="352.5" r="2" fill="#EF4444" />
//                     <circle cx="432" cy="352.5" r="2" fill="#F59E0B" />
//                     <circle cx="438" cy="352.5" r="2" fill="#10B981" />
                    
//                     {/* UI Header Text Placeholder  */}
//                     <text x="445" y="356" font-family="sans-serif" font-size="8" font-weight="bold" fill="#475569">BLOG</text>
                    
//                     {/* Simulated Content Lines  */}
//                     <rect x="426" y="368" width="55" height="6" rx="2" fill="#3B82F6" />
//                     <rect x="426" y="380" width="78" height="3" rx="1.5" fill="#94A3B8" />
//                     <rect x="426" y="387" width="68" height="3" rx="1.5" fill="#94A3B8" />
//                     <rect x="426" y="394" width="74" height="3" rx="1.5" fill="#94A3B8" />

//                     {/* Decorative Layout Box  */}
//                     <rect x="488" y="366" width="16" height="10" rx="1" fill="#C8E6C9" />

//                 </g>

//                 {/* Right Arm & Hand (Foreground Layer - Over Laptop)  */}
//                 <path d="M 370 450 Q 420 460 490 495" stroke="#1D4ED8" stroke-width="36" stroke-linecap="round" fill="none" />
//                 <path d="M 370 450 Q 420 460 490 495" stroke="#2563EB" stroke-width="28" stroke-linecap="round" fill="none" />

//                 {/* Right Hand Sleeve Line  */}
//                 <path d="M 470 478 L 480 492" stroke="#1E293B" stroke-width="8" stroke-linecap="round" />

//                 {/* Right Hand Fingers  */}
//                 <ellipse cx="498" cy="502" rx="12" ry="8" fill="#FDBA74" stroke="#1E293B" stroke-width="8" />

//             </svg>
            
//         </>
//     );
// }