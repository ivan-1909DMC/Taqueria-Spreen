import React from 'react';

interface SpreenLogoProps {
  className?: string;
  size?: number;
  highlighted?: boolean;
}

export default function SpreenLogo({ className = '', size = 48, highlighted = false }: SpreenLogoProps) {
  // Spreen's silhouette silhouette: Cap facing left, shaggy hair behind, hoodie.
  // We craft a pristine, math-modeled Bezier SVG path that renders the iconic profile silhouette perfectly.
  return (
    <div 
      className={`relative flex items-center justify-center shrink-0 transition-all duration-300 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm select-none"
      >
        {/* Outer Circular Badge */}
        <circle 
          cx="50" 
          cy="50" 
          r="48" 
          className={`transition-colors duration-300 ${
            highlighted 
              ? 'fill-orange-600 stroke-amber-400 stroke-2' 
              : 'fill-slate-900 stroke-slate-800 stroke-[1.5]'
          }`}
        />
        
        {/* Spreen Silhouette Profile - Hand-crafted Bezier approximation of the uploaded silhouette */}
        {/* Facing Left, Cap at the top (bill pointing left), hair clump behind, hoodie silhouette */}
        <path
          d="
            M 68,78
            C 68,74 65,70 63,68
            C 60,65 55,62 50,56
            C 44,51 43,46 43,43
            C 43,40 40,36 38,34
            C 36,32 34,29 34,26
            C 34,25 35,24 35,23
            C 31,23 27,24 24,26
            C 18,30 15,36 15,44
            C 15,46 17,48 19,48
            C 21,48 24,47 25,45
            C 27,43 28,42 30,41
            L 34,44
            C 33,46 32,48 31,50
            C 29,53 28,55 28,58
            C 28,60 29,61 31,63
            C 32,64 32,65 31,66
            C 30,67 29,68 28,69
            C 26,71 27,74 29,76
            C 31,78 33,80 34,84
            C 35,88 36,92 37,96
            L 73,96
            C 72,92 71,88 71,84
            C 71,81 69,79 68,78
            Z
          "
          className="fill-white"
          transform="translate(1, -2) scale(1.05)"
          transform-origin="center"
        />

        {/* Head detailed silhouette path for high resemblance */}
        <path
          d="
            M 62,23
            C 58,16 50,14 43,15
            C 35,16 29,20 25,26
            C 22,30 23,32 20,33
            L 12,35
            L 19,41
            C 22,43 25,44 26,46
            C 25,48 24,49 23,51
            C 22,53 24,56 26,56
            C 28,56 29,55 30,53
            C 31,52 32,52 33,53
            C 31,56 31,59 34,61
            C 36,62 38,60 38,58
            C 38,57 39,56 40,57
            C 39,59 38,62 41,63
            C 43,64 45,62 46,60
            C 47,59 48,59 49,60
            C 47,63 48,66 52,66
            C 55,66 57,63 58,60
            C 59,59 62,59 61,64
            C 60,68 62,71 65,71
            C 68,71 70,66 69,60
            C 69,57 70,55 70,52
            C 73,50 71,45 68,43
            C 65,41 64,36 65,33
            C 66,30 65,26 62,23
            Z
          "
          className={`transition-colors duration-300 ${
            highlighted ? 'fill-slate-950' : 'fill-white'
          }`}
          transform="translate(0, 0)"
        />
      </svg>
    </div>
  );
}
