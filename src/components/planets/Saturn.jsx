import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import saturnImg from '../../assets/saturn.png';
import StarBackground from '../StarBackground';

const Saturn = ({ isActive }) => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const imgRef = useRef(null);
    const detailsRef = useRef(null);

    useEffect(() => {
        if (isActive) {
            const tl = gsap.timeline();

            // Floating ring effect - subtle rotation wiggle
            gsap.to(imgRef.current, {
                rotation: 5,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            tl.fromTo(titleRef.current,
                { x: -100, opacity: 0, letterSpacing: '20px' },
                { x: 0, opacity: 1, letterSpacing: '5px', duration: 1.5, ease: "power3.out" }
            )
                .fromTo(imgRef.current,
                    { scale: 0.8, opacity: 0, rotation: -10 },
                    { scale: 1, opacity: 1, rotation: 0, duration: 2, ease: "power2.out" },
                    "-=1.2"
                )
                .fromTo(detailsRef.current.children,
                    { y: 50, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" },
                    "-=1.0"
                );

        } else {
            gsap.to(titleRef.current, { x: -50, opacity: 0, duration: 0.5 });
            gsap.to(imgRef.current, { scale: 0.8, opacity: 0, duration: 0.5 });
            gsap.to(detailsRef.current.children, { y: 20, opacity: 0, duration: 0.4 });
        }
    }, [isActive]);

    return (
        <div ref={containerRef} className="planet-slide-content" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'row', position: 'relative', overflow: 'hidden' }}>
            <StarBackground />
            <div className="slide-content-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '10%', zIndex: 10 }}>
                <div className="slide-number">
                    <p ref={titleRef} style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '80px', fontWeight: 900, color: '#fff', margin: 0, letterSpacing: '5px' }}>
                        SATURN
                    </p>
                </div>
                <div ref={detailsRef} className="slide-details-group">
                    <div className="slide-detail" style={{ marginBottom: '30px', maxWidth: '600px' }}>
                        <p style={{ fontSize: '16px', color: '#ccc', lineHeight: 1.6 }}>
                            Saturn is the sixth planet from the Sun, with the largest planetary rings in the Solar System. It is the second-largest planet after Jupiter, and recently, with many other moons being discovered, it surpassed the number of Jupiter’s moons.
                        </p>
                    </div>
                    <div className="slide-detail-facts" style={{ display: 'flex', gap: '20px', color: '#fff' }}>
                        <div>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                ORBIT PERIOD: <span style={{ opacity: 0.8 }}>10,755.70 Earth days</span>
                            </h5>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                KNOWN MOONS: <span style={{ opacity: 0.8 }}>62</span>
                            </h5>
                        </div>
                    </div>
                </div>
            </div>

            <div className="slide-img-wrapper" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 20 }}>
                <div className="slide-text">
                    <h4 style={{ position: 'absolute', top: '50%', left: '0', transform: 'translateY(-50%)', fontSize: '300px', opacity: 0.05, zIndex: 1, pointerEvents: 'none' }}>06</h4>
                </div>
                <img
                    ref={imgRef}
                    src={saturnImg}
                    alt="Saturn"
                    style={{ width: '80%', height: 'auto', maxHeight: '80%', objectFit: 'contain', zIndex: 2 }}
                />
            </div>
        </div>
    );
};

export default Saturn;
