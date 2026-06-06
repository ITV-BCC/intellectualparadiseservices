import React from 'react';

const Logo = ({ width = "48", className = "" }) => {
  return (
    <svg 
      className={className} 
      width={width} 
      viewBox="0 0 200 200" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible', filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.1))' }}
    >
      <g>
        {/* Trunk and Roots */}
        <path 
          d="M 60,190 
             C 80,160 85,130 90,110 
             C 75,105 60,100 50,95 
             C 65,100 80,105 95,110 
             C 100,112 100,112 105,110 
             C 120,105 135,100 150,95
             C 140,100 125,105 110,110
             C 115,130 120,160 140,190
             C 120,180 100,170 100,170
             C 100,170 80,180 60,190 Z" 
          fill="#8B4513" 
        />
        
        {/* Center blue abstract "ip" */}
        <path 
          d="M 90,95 C 80,80 90,95 105,100 C 115,100 125,85 115,85 C 110,85 105,95 110,95" 
          stroke="#0000FF" 
          strokeWidth="4" 
          fill="none" 
          strokeLinecap="round" 
        />
        <path 
          d="M 97,85 L 97,95 L 99,95" 
          stroke="#0000FF" 
          strokeWidth="4" 
          fill="none" 
          strokeLinecap="round" 
        />
        
        {/* Red Star serving as the dot of 'i' */}
        <polygon 
          points="97,70 99,74 103,74 100,77 101,81 97,79 93,81 94,77 91,74 95,74" 
          fill="#FF0000" 
        />
        
        {/* Leaf Template Function */}
        <defs>
          <g id="leaf">
            <path 
              d="M 0,-35 
                 C 25,-15 25,15 0,35 
                 C -25,15 -25,-15 0,-35 Z" 
            />
            {/* Inner veins */}
            <line x1="0" y1="-35" x2="0" y2="35" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
            <line x1="0" y1="0" x2="-10" y2="-10" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
            <line x1="0" y1="0" x2="10" y2="-10" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
            <line x1="0" y1="15" x2="-12" y2="5" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
            <line x1="0" y1="15" x2="12" y2="5" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
            <line x1="0" y1="35" x2="0" y2="45" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
          </g>
        </defs>

        {/* The 6 Leaves Arranged Radially */}
        <use href="#leaf" fill="#0000FF" transform="translate(45, 110) rotate(-70)" />
        <use href="#leaf" fill="#1E90FF" transform="translate(55, 55) rotate(-35)" />
        <use href="#leaf" fill="#00FF00" transform="translate(100, 30) rotate(0)" />
        <use href="#leaf" fill="#FFFF00" transform="translate(145, 55) rotate(35)" />
        <use href="#leaf" fill="#FF4500" transform="translate(155, 110) rotate(70)" />
        <use href="#leaf" fill="#FF0000" transform="translate(145, 160) rotate(105)" />
        
        {/* Adjusted last leaf to mimic layout in image */}
        <use href="#leaf" fill="#FF0000" transform="translate(150, 115) rotate(70) scale(0.001)" /> 
      </g>
    </svg>
  );
};

export default Logo;
