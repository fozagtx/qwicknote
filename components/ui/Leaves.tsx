import React from "react";

const LEAF_COUNT = 15;

export default function Leaves() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {Array.from({ length: LEAF_COUNT }).map((_, i) => {

        const left = Math.random() * 100; 
        const delay = Math.random() * -20; 
        const duration = 8 + Math.random() * 6; 
        return (
          <span
            key={i}
            className="leaf"
            style={{
              left: `${left}vw`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          >
            🌿
          </span>
        );
      })}
    </div>
  );
}
