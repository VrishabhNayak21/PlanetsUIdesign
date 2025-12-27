import { useEffect, useRef } from 'react';
import Parallax from 'parallax-js';
import gsap from 'gsap';

// Import images
import backgroundImg from '../assets/background.png';
import rockImg from '../assets/rock.png';
import earthImg from '../assets/earth.png';
import midImg from '../assets/mid.png';
import foregroundImg from '../assets/foreground.png';

const Hero = () => {
    const sceneRef = useRef(null);
    const textRef = useRef(null);
    const earthRef = useRef(null);
    const rockRef = useRef(null);
    const midRef = useRef(null);

    useEffect(() => {
        let parallaxInstance;
        if (sceneRef.current) {
            // Increased scalar for more effective motion
            parallaxInstance = new Parallax(sceneRef.current, {
                relativeInput: true,
                hoverOnly: true
            });
        }

        // GSAP Animations
        const tl = gsap.timeline();

        // 1. Initial State (Clear any pre-existing transforms/opacity to ensure clean slate)
        gsap.set([earthRef.current, rockRef.current, midRef.current, textRef.current.children], { clearProps: "all" });

        // 2. Entrance Animation (using .from positions) - Enhanced
        tl.from(rockRef.current, {
            duration: 1.5,
            y: 100,
            opacity: 0,
            ease: "power3.out"
        }, 0.2)
            .from(earthRef.current, {
                duration: 1.8,
                y: 100,
                opacity: 0,
                ease: "power2.out"
            }, 0.5)
            .from(midRef.current, {
                duration: 1.5,
                y: 100,
                opacity: 0,
                ease: "power3.out"
            }, 0.8)
            .from(textRef.current.children, {
                duration: 1.2,
                y: 50,
                opacity: 0,
                rotation: 90,
                scale: 0.5,
                stagger: {
                    amount: 0.5,
                    from: "center"
                },
                ease: "back.out(2.5)" // Dramatic pop
            }, "-=0.5");

        // ... Earth and Rock animations ...

        // Text - Advanced Organic Motion Design
        gsap.to(textRef.current.children, {
            y: "random(-20, 20)", // Random floating
            x: "random(-10, 10)",
            rotation: "random(-10, 10)",
            scale: "random(0.9, 1.1)",
            duration: "random(2, 4)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: {
                amount: 1,
                from: "random",
                repeat: -1,
                yoyo: true
            },
            delay: 1.5
        });

        // Cleanup
        return () => {
            if (parallaxInstance) {
                parallaxInstance.destroy();
            }
        };
    }, []);

    const title = "PLANETS";

    return (
        <section id="sectionone" className="screen">
            <div id="scene" ref={sceneRef}>
                <div data-depth="0.2" className="hero-bg">
                    <img src={backgroundImg} alt="" />
                </div>
                <div data-depth="0.6" className="hero-rock">
                    <div ref={rockRef}>
                        <img src={rockImg} alt="" />
                    </div>
                </div>
                <div data-depth="0.4" className="hero-earth">
                    <div ref={earthRef} className="hero-earth-wrapper">
                        <img src={earthImg} alt="" />
                    </div>
                </div>
                <div data-depth="0.4" className="hero-text">
                    <h1 ref={textRef}>
                        {title.split("").map((char, index) => (
                            <span key={index} style={{ display: 'inline-block' }}>{char}</span>
                        ))}
                    </h1>
                </div>
                <div data-depth="0.8" className="hero-mid">
                    <div ref={midRef}>
                        <img src={midImg} alt="" />
                    </div>
                </div>
                <div data-depth="0.3" className="hero-fore">
                    <img src={foregroundImg} alt="" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
