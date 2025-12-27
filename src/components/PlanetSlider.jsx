import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination } from 'swiper/modules';
import gsap from 'gsap';

import 'swiper/css';
import 'swiper/css/pagination';

// Import Planet Components
import Mercury from './planets/Mercury';
import Venus from './planets/Venus';
import Earth from './planets/Earth';
import Mars from './planets/Mars';
import Jupiter from './planets/Jupiter';
import Saturn from './planets/Saturn';
import Uranus from './planets/Uranus';
import Neptune from './planets/Neptune';

// Import decorator image
import rockImg from '../assets/rock.png';

export default function PlanetSlider() {
    const keys = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"];
    const [activeIndex, setActiveIndex] = useState(0);

    const handleSlideChange = (swiper) => {
        setActiveIndex(swiper.activeIndex);
    };

    return (
        <section id="sectiontwo" className="screen">
            <div className="swiper-container">
                <Swiper
                    direction={'vertical'}
                    speed={1200}
                    modules={[Mousewheel, Pagination]}
                    slidesPerView={1}
                    spaceBetween={0}
                    mousewheel={{
                        releaseOnEdges: true,
                        forceToAxis: true,
                        sensitivity: 0.5
                    }}
                    pagination={{
                        el: ".planet-links",
                        clickable: true,
                        renderBullet: function (index, className) {
                            return '<div class="' + className + '"></div>';
                        }
                    }}
                    onSlideChange={handleSlideChange}
                    style={{ height: '100vh', width: '100%' }}
                >
                    <SwiperSlide><Mercury isActive={activeIndex === 0} /></SwiperSlide>
                    <SwiperSlide><Venus isActive={activeIndex === 1} /></SwiperSlide>
                    <SwiperSlide><Earth isActive={activeIndex === 2} /></SwiperSlide>
                    <SwiperSlide><Mars isActive={activeIndex === 3} /></SwiperSlide>
                    <SwiperSlide><Jupiter isActive={activeIndex === 4} /></SwiperSlide>
                    <SwiperSlide><Saturn isActive={activeIndex === 5} /></SwiperSlide>
                    <SwiperSlide><Uranus isActive={activeIndex === 6} /></SwiperSlide>
                    <SwiperSlide><Neptune isActive={activeIndex === 7} /></SwiperSlide>
                </Swiper>
            </div>

            {/* SLIDER LINKS */}
            <div>
                <div className="rockbg1">
                    <img src={rockImg} alt="" />
                </div>
                <div className="planet-links"></div>
            </div>
        </section>
    );
}
