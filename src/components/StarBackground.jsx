import React, { useEffect, useRef } from 'react';

const StarBackground = () => {
    const starContainerRef = useRef(null);

    useEffect(() => {
        const createStars = () => {
            if (!starContainerRef.current) return;

            const existingStars = starContainerRef.current.querySelectorAll('.star');
            existingStars.forEach(star => star.remove());

            // Create 200 stars
            for (let i = 0; i < 200; i++) {
                const star = document.createElement("div");
                star.className = "star";

                // Random Size
                star.style.width = Math.random() * 2 + "px";
                star.style.height = star.style.width;

                // Random Position
                star.style.top = Math.random() * 100 + "%";
                star.style.left = Math.random() * 100 + "%";

                // Random Animation Props (handled by CSS var if supported, or inline)
                const duration = Math.random() * 3 + 2 + "s";
                const opacity = Math.random();

                star.style.setProperty('--star-duration', duration);
                star.style.setProperty('--star-opacity', opacity);

                // Fallback for animation if vars mostly work in CSS
                star.style.animation = `twinkle ${duration} ease-in-out infinite`;

                starContainerRef.current.appendChild(star);
            }
        };

        createStars();

        // Optional: resize listener? For now static creation is fine as it uses %
    }, []);

    return (
        <div
            ref={starContainerRef}
            className="star-background"
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                pointerEvents: 'none',
                overflow: 'hidden'
            }}
        ></div>
    );
};

export default StarBackground;
