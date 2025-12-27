import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import earthImg from '../../assets/earth1.png';
import StarBackground from '../StarBackground';

const Earth = ({ isActive }) => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const imgRef = useRef(null);
    const detailsRef = useRef(null);

    useEffect(() => {
        if (isActive) {
            const tl = gsap.timeline();

            // Gentle floating + rotation for Earth
            gsap.to(imgRef.current, {
                rotation: 360,
                repeat: -1,
                duration: 120, // Slow rotation
                ease: "linear"
            });

            tl.fromTo(titleRef.current,
                { y: -100, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "bounce.out" }
            )
                .fromTo(imgRef.current,
                    { scale: 0.2, opacity: 0 },
                    { scale: 1, opacity: 1, duration: 1.5, ease: "elastic.out(1, 0.5)" },
                    "-=0.8"
                )
                .fromTo(detailsRef.current.children,
                    { x: 50, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" },
                    "-=1.0"
                );

        } else {
            gsap.to(titleRef.current, { y: -100, opacity: 0, duration: 0.5 });
            gsap.to(imgRef.current, { scale: 0.2, opacity: 0, duration: 0.5 });
            gsap.to(detailsRef.current.children, { x: 50, opacity: 0, duration: 0.5 });
        }
    }, [isActive]);

    return (
        <div ref={containerRef} className="planet-slide-content" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'row', position: 'relative', overflow: 'hidden' }}>
            <StarBackground />
            <div className="slide-content-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '10%', zIndex: 10 }}>
                <div className="slide-number">
                    <p ref={titleRef} style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '80px', fontWeight: 900, color: '#fff', margin: 0, letterSpacing: '5px' }}>
                        EARTH
                    </p>
                </div>
                <div ref={detailsRef} className="slide-details-group">
                    <div className="slide-detail" style={{ marginBottom: '30px', maxWidth: '600px' }}>
                        <p style={{ fontSize: '16px', color: '#ccc', lineHeight: 1.6 }}>
                            Earth is the third planet from the Sun and the fifth largest planet in the Solar System with the highest density. It is currently the only known location where life is present.
                        </p>
                    </div>
                    <div className="slide-detail-facts" style={{ display: 'flex', gap: '20px', color: '#fff' }}>
                        <div>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                ORBIT PERIOD: <span style={{ opacity: 0.8 }}>365.26 Earth days</span>
                            </h5>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                KNOWN MOONS: <span style={{ opacity: 0.8 }}>1</span>
                            </h5>
                        </div>
                    </div>
                </div>
            </div>

            <div className="slide-img-wrapper" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 20 }}>
                <div className="slide-text">
                    <h4 style={{ position: 'absolute', top: '50%', left: '0', transform: 'translateY(-50%)', fontSize: '300px', opacity: 0.05, zIndex: 1, pointerEvents: 'none' }}>03</h4>
                </div>
                <img
                    ref={imgRef}
                    src={earthImg}
                    alt="Earth"
                    style={{ width: '80%', height: 'auto', maxHeight: '80%', objectFit: 'contain', zIndex: 2 }}
                />
            </div>
        </div>
    );
};

export default Earth;
