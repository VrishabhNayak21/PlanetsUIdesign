import React, { useEffect, useRef } from 'react';
import './SolarSystem.css';

const SolarSystem = () => {
    const wrapperRef = useRef(null);

    useEffect(() => {
        const createStars = () => {
            if (!wrapperRef.current) return;

            const existingStars = wrapperRef.current.querySelectorAll('.star');
            existingStars.forEach(star => star.remove());

            for (let i = 0; i < 1000; i++) {
                const star = document.createElement("div");
                star.className = "star";
                star.style.width = Math.random() * 2 + "px"; // Variable size
                star.style.height = star.style.width;
                star.style.top = Math.random() * 100 + "%";
                star.style.left = Math.random() * 100 + "%";

                // Random animation properties
                star.style.setProperty('--star-duration', Math.random() * 3 + 2 + "s");
                star.style.setProperty('--star-opacity', Math.random());

                wrapperRef.current.appendChild(star);
            }
        };

        const createShootingStars = () => {
            if (!wrapperRef.current) return;
            // Clear existing shooting stars
            const existingShooters = wrapperRef.current.querySelectorAll('.shooting-star');
            existingShooters.forEach(s => s.remove());

            // Create a few shooting stars
            for (let i = 0; i < 3; i++) {
                const shooter = document.createElement("div");
                shooter.className = "shooting-star";

                // Random start positions scattered more broadly
                // Start from mostly top (-10% to 60%) and random horizontal (-10% to 110%)
                // Since they move diagonal down-left, starting top-right is best but we vary it.
                shooter.style.top = Math.random() * 80 - 10 + "%";
                shooter.style.left = Math.random() * 100 + 20 + "%";

                // Random delay (longer delays for "less" frequent feel)
                shooter.style.animationDelay = Math.random() * 15 + "s";

                wrapperRef.current.appendChild(shooter);
            }
        }

        createStars();
        createShootingStars();

        return () => {
            if (wrapperRef.current) {
                const stars = wrapperRef.current.querySelectorAll('.star');
                const shooters = wrapperRef.current.querySelectorAll('.shooting-star');
                stars.forEach(s => s.remove());
                shooters.forEach(s => s.remove());
            }
        };
    }, []);

    return (
        <div className="solar-system-wrapper" ref={wrapperRef}>
            <div className="solar-system-container">
                <div className="sun">
                    <img src="/solar-images/sun.png" alt="sun" />
                </div>
                <div className="mercury"></div>
                <div className="venus"></div>
                <div className="earth">
                    <div className="moon"></div>
                </div>
                <div className="mars"></div>
                <div className="jupiter"></div>
                <div className="saturn"></div>
                <div className="uranus"></div>
                <div className="neptune"></div>
                <div className="pluto"></div>
            </div>
        </div>
    );
};

export default SolarSystem;
