import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import mercuryImg from '../../assets/mercury.png';
import StarBackground from '../StarBackground';

const Mercury = ({ isActive }) => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const imgRef = useRef(null);
    const detailsRef = useRef(null);

    useEffect(() => {
        if (isActive) {
            // Entrance Animation
            const tl = gsap.timeline();

            tl.fromTo(titleRef.current,
                { x: -100, opacity: 0 },
                { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
            )
                .fromTo(imgRef.current,
                    { scale: 0.5, opacity: 0, rotation: -20 },
                    { scale: 1, opacity: 1, rotation: 0, duration: 1.2, ease: "back.out(1.7)" },
                    "-=0.8"
                )
                .fromTo(detailsRef.current.children,
                    { y: 50, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" },
                    "-=0.6"
                );

        } else {
            // Exit Animation
            gsap.to(titleRef.current, { x: 100, opacity: 0, duration: 0.5 });
            gsap.to(imgRef.current, { scale: 0.8, opacity: 0, duration: 0.5 });
            gsap.to(detailsRef.current.children, { y: 20, opacity: 0, duration: 0.4 });
        }
    }, [isActive]);

    return (
        <div ref={containerRef} className="planet-slide-content" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'row', position: 'relative', overflow: 'hidden' }}>
            <StarBackground />
            {/* Left Content */}
            <div className="slide-content-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '10%', zIndex: 10 }}>
                <div className="slide-number">
                    <p ref={titleRef} style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '80px', fontWeight: 900, color: '#fff', margin: 0, letterSpacing: '5px' }}>
                        MERCURY
                    </p>
                </div>
                <div ref={detailsRef} className="slide-details-group">
                    <div className="slide-detail" style={{ marginBottom: '30px', maxWidth: '600px' }}>
                        <p style={{ fontSize: '16px', color: '#ccc', lineHeight: 1.6 }}>
                            Mercury is the closest planet to the Sun but, perhaps surprisingly, it does not have the highest temperatures. It is the second densest planet of the Solar System, but also the smallest planet. The structure of Mercury makes it the most similar planet to Earth.
                        </p>
                    </div>
                    <div className="slide-detail-facts" style={{ display: 'flex', gap: '20px', color: '#fff' }}>
                        <div>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                ORBIT PERIOD: <span style={{ opacity: 0.8 }}>87.97 Earth Days</span>
                            </h5>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                KNOWN MOONS: <span style={{ opacity: 0.8 }}>None</span>
                            </h5>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Image */}
            <div className="slide-img-wrapper" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 20 }}>
                <div className="slide-text">
                    <h4 style={{ position: 'absolute', top: '50%', left: '0', transform: 'translateY(-50%)', fontSize: '300px', opacity: 0.05, zIndex: 1, pointerEvents: 'none' }}>01</h4>
                </div>
                <img
                    ref={imgRef}
                    src={mercuryImg}
                    alt="Mercury"
                    style={{ width: '80%', height: 'auto', maxHeight: '80%', objectFit: 'contain', zIndex: 2 }}
                />
            </div>
        </div>
    );
};

export default Mercury;
