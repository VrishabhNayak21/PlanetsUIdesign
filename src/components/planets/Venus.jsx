import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import venusImg from '../../assets/venus.png';
import StarBackground from '../StarBackground';

const Venus = ({ isActive }) => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const imgRef = useRef(null);
    const detailsRef = useRef(null);

    useEffect(() => {
        if (isActive) {
            const tl = gsap.timeline();

            // Floating effect loop
            gsap.to(imgRef.current, {
                y: 15,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            tl.fromTo(titleRef.current,
                { rotateX: 90, opacity: 0 },
                { rotateX: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
            )
                .fromTo(imgRef.current,
                    { scale: 0, opacity: 0, rotation: 180 },
                    { scale: 1, opacity: 1, rotation: 0, duration: 1.5, ease: "expo.out" },
                    "-=1.0"
                )
                .fromTo(detailsRef.current.children,
                    { x: -50, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" },
                    "-=0.8"
                );

        } else {
            gsap.to(titleRef.current, { opacity: 0, duration: 0.5 });
            gsap.to(imgRef.current, { scale: 0.5, opacity: 0, duration: 0.5 });
            gsap.to(detailsRef.current.children, { x: -50, opacity: 0, duration: 0.4 });
        }
    }, [isActive]);

    return (
        <div ref={containerRef} className="planet-slide-content" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'row', position: 'relative', overflow: 'hidden' }}>
            <StarBackground />
            <div className="slide-content-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '10%', zIndex: 10 }}>
                <div className="slide-number">
                    <p ref={titleRef} style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '80px', fontWeight: 900, color: '#fff', margin: 0, letterSpacing: '5px' }}>
                        VENUS
                    </p>
                </div>
                <div ref={detailsRef} className="slide-details-group">
                    <div className="slide-detail" style={{ marginBottom: '30px', maxWidth: '600px' }}>
                        <p style={{ fontSize: '16px', color: '#ccc', lineHeight: 1.6 }}>
                            Venus is the second planet from the Sun and the sixth-largest. Together with Mercury, they are the only planets without a satellite, even though Mercury is closer to the sun, Venus is the hottest planet.
                        </p>
                    </div>
                    <div className="slide-detail-facts" style={{ display: 'flex', gap: '20px', color: '#fff' }}>
                        <div>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                ORBIT PERIOD: <span style={{ opacity: 0.8 }}>224.70 Earth days</span>
                            </h5>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                KNOWN MOONS: <span style={{ opacity: 0.8 }}>None</span>
                            </h5>
                        </div>
                    </div>
                </div>
            </div>

            <div className="slide-img-wrapper" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 20 }}>
                <div className="slide-text">
                    <h4 style={{ position: 'absolute', top: '50%', left: '0', transform: 'translateY(-50%)', fontSize: '300px', opacity: 0.05, zIndex: 1, pointerEvents: 'none' }}>02</h4>
                </div>
                <img
                    ref={imgRef}
                    src={venusImg}
                    alt="Venus"
                    style={{ width: '80%', height: 'auto', maxHeight: '80%', objectFit: 'contain', zIndex: 2 }}
                />
            </div>
        </div>
    );
};

export default Venus;
