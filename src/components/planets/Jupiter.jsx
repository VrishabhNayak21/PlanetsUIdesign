import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import jupiterImg from '../../assets/jupiter.png';
import StarBackground from '../StarBackground';

const Jupiter = ({ isActive }) => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const imgRef = useRef(null);
    const detailsRef = useRef(null);

    useEffect(() => {
        if (isActive) {
            const tl = gsap.timeline();

            // Massive presence, slow and heavy entrance
            tl.fromTo(titleRef.current,
                { scale: 2, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" }
            )
                .fromTo(imgRef.current,
                    { scale: 0.5, opacity: 0, y: 100 },
                    { scale: 1, opacity: 1, y: 0, duration: 1.8, ease: "elastic.out(1, 0.75)" },
                    "-=1.2"
                )
                .fromTo(detailsRef.current.children,
                    { opacity: 0 },
                    { opacity: 1, duration: 1.5, stagger: 0.3, ease: "power1.inOut" },
                    "-=1.0"
                );

        } else {
            gsap.to(titleRef.current, { opacity: 0, scale: 1.5, duration: 0.5 });
            gsap.to(imgRef.current, { opacity: 0, scale: 0.5, duration: 0.5 });
            gsap.to(detailsRef.current.children, { opacity: 0, duration: 0.3 });
        }
    }, [isActive]);

    return (
        <div ref={containerRef} className="planet-slide-content" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'row', position: 'relative', overflow: 'hidden' }}>
            <StarBackground />

            <div className="slide-content-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '10%', zIndex: 10 }}>
                <div className="slide-number">
                    <p ref={titleRef} style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '80px', fontWeight: 900, color: '#fff', margin: 0, letterSpacing: '5px' }}>
                        JUPITER
                    </p>
                </div>
                <div ref={detailsRef} className="slide-details-group">
                    <div className="slide-detail" style={{ marginBottom: '30px', maxWidth: '600px' }}>
                        <p style={{ fontSize: '16px', color: '#ccc', lineHeight: 1.6 }}>
                            Jupiter is the fifth planet from the Sun and the largest planet of the Solar System. It is the oldest planet of the Solar System thus it was the first to take shape out of the remains of the solar nebula.
                        </p>
                    </div>
                    <div className="slide-detail-facts" style={{ display: 'flex', gap: '20px', color: '#fff' }}>
                        <div>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                ORBIT PERIOD: <span style={{ opacity: 0.8 }}>4,332.82 Earth days</span>
                            </h5>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                KNOWN MOONS: <span style={{ opacity: 0.8 }}>67</span>
                            </h5>
                        </div>
                    </div>
                </div>
            </div>

            <div className="slide-img-wrapper" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 20 }}>
                <div className="slide-text">
                    <h4 style={{ position: 'absolute', top: '50%', left: '0', transform: 'translateY(-50%)', fontSize: '300px', opacity: 0.05, zIndex: 1, pointerEvents: 'none' }}>05</h4>
                </div>
                <img
                    ref={imgRef}
                    src={jupiterImg}
                    alt="Jupiter"
                    style={{ width: '80%', height: 'auto', maxHeight: '80%', objectFit: 'contain', zIndex: 2 }}
                />
            </div>
        </div>
    );
};

export default Jupiter;
