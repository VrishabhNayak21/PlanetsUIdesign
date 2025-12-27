import mercuryImg from '../assets/mercury.png';
import venusImg from '../assets/venus.png';
import earthImg from '../assets/earth1.png'; // Note: using earth1.png as per original file usage
import marsImg from '../assets/mars.png';
import jupiterImg from '../assets/jupiter.png';
import saturnImg from '../assets/saturn.png';
import uranusImg from '../assets/uranus.png';
import neptuneImg from '../assets/neptune.png';

export const planets = [
    {
        name: "Mercury",
        id: "01",
        text: "Mercury is the closest planet to the Sun but, perhaps surprisingly, it does not have the highest temperatures. It is the second densest planet of the Solar System, but also the smallest planet. The structure of Mercury makes it the most similar planet to Earth.",
        orbit: "87.97 Earth Days",
        moons: "None",
        image: mercuryImg
    },
    {
        name: "Venus",
        id: "02",
        text: "Venus is the second planet from the Sun and the sixth-largest. Together with Mercury, they are the only planets without a satellite, even though Mercury is closer to the sun, Venus is the hottest planet.",
        orbit: "224.70 Earth days",
        moons: "None",
        image: venusImg
    },
    {
        name: "Earth",
        id: "03",
        text: "Earth is the third planet from the Sun and the fifth largest planet in the Solar System with the highest density. It is currently the only known location where life is present.",
        orbit: "365.26 Earth days",
        moons: "1",
        image: earthImg
    },
    {
        name: "Mars",
        id: "04",
        text: "Mars is the fourth planet from the Sun and the second-smallest planet with a thin atmosphere, having the surface features reminiscent both of the impact craters of the Moon, and the valleys, deserts and polar ice caps of Earth.",
        orbit: "686.98 Earth days",
        moons: "2",
        image: marsImg
    },
    {
        name: "Jupiter",
        id: "05",
        text: "Jupiter is the fifth planet from the Sun and the largest planet of the Solar System. It is the oldest planet of the Solar System thus it was the first to take shape out of the remains of the solar nebula.",
        orbit: "4,332.82 Earth days",
        moons: "67",
        image: jupiterImg
    },
    {
        name: "Saturn",
        id: "06",
        text: "Saturn is the sixth planet from the Sun, with the largest planetary rings in the Solar System. It is the second-largest planet after Jupiter, and recently, with many other moons being discovered, it surpassed the number of Jupiter’s moons.",
        orbit: "10,755.70 Earth days",
        moons: "62",
        image: saturnImg
    },
    {
        name: "Uranus",
        id: "07",
        text: "Uranus is the seventh planet discovered in the Solar System that also led to the discovery of the last planet, Neptune they are both referred to as ice giants.",
        orbit: "30,687.15 Earth days",
        moons: "27",
        image: uranusImg
    },
    {
        name: "Neptune",
        id: "08",
        text: "Neptune is the fourth largest and the farthest planet of the Solar System with the most powerful wind speeds out of all the planets. It is the smallest of the gas giants.",
        orbit: "60,190.03 Earth days",
        moons: "14",
        image: neptuneImg
    }
];
