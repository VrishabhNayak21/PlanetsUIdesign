import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import neptuneImg from '../../assets/neptune.png';
import StarBackground from '../StarBackground';

const Neptune = ({ isActive }) => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const imgRef = useRef(null);
    const detailsRef = useRef(null);

    useEffect(() => {
        if (isActive) {
            const tl = gsap.timeline();

            // Windy / Stormy vibe - shake effect? Or just smooth float
            gsap.to(imgRef.current, {
                x: 10,
                y: -10,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            tl.fromTo(titleRef.current,
                { opacity: 0, filter: 'blur(10px)' },
                { opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: "power2.out" }
            )
                .fromTo(imgRef.current,
                    { scale: 1.5, opacity: 0 },
                    { scale: 1, opacity: 1, duration: 2, ease: "power4.out" },
                    "-=1.2"
                )
                .fromTo(detailsRef.current.children,
                    { y: 50, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" },
                    "-=1.5"
                );

        } else {
            gsap.to(titleRef.current, { opacity: 0, filter: 'blur(10px)', duration: 0.5 });
            gsap.to(imgRef.current, { opacity: 0, scale: 1.2, duration: 0.5 });
            gsap.to(detailsRef.current.children, { y: 50, opacity: 0, duration: 0.4 });
        }
    }, [isActive]);

    return (
        <div ref={containerRef} className="planet-slide-content" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'row', position: 'relative', overflow: 'hidden' }}>
            <StarBackground />
            <div className="slide-content-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '10%', zIndex: 10 }}>
                <div className="slide-number">
                    <p ref={titleRef} style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '80px', fontWeight: 900, color: '#fff', margin: 0, letterSpacing: '5px' }}>
                        NEPTUNE
                    </p>
                </div>
                <div ref={detailsRef} className="slide-details-group">
                    <div className="slide-detail" style={{ marginBottom: '30px', maxWidth: '600px' }}>
                        <p style={{ fontSize: '16px', color: '#ccc', lineHeight: 1.6 }}>
                            Neptune is the fourth largest and the farthest planet of the Solar System with the most powerful wind speeds out of all the planets. It is the smallest of the gas giants.
                        </p>
                    </div>
                    <div className="slide-detail-facts" style={{ display: 'flex', gap: '20px', color: '#fff' }}>
                        <div>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                ORBIT PERIOD: <span style={{ opacity: 0.8 }}>60,190.03 Earth days</span>
                            </h5>
                            <h5 style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '1px' }}>
                                KNOWN MOONS: <span style={{ opacity: 0.8 }}>14</span>
                            </h5>
                        </div>
                    </div>
                </div>
            </div>

            <div className="slide-img-wrapper" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 20 }}>
                <div className="slide-text">
                    <h4 style={{ position: 'absolute', top: '50%', left: '0', transform: 'translateY(-50%)', fontSize: '300px', opacity: 0.05, zIndex: 1, pointerEvents: 'none' }}>08</h4>
                </div>
                <img
                    ref={imgRef}
                    src={neptuneImg}
                    alt="Neptune"
                    style={{ width: '80%', height: 'auto', maxHeight: '80%', objectFit: 'contain', zIndex: 2 }}
                />
            </div>
        </div>
    );
};

export default Neptune;
