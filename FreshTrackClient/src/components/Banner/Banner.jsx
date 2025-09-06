import React from 'react';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import image1 from '../../assets/banner-image/img1.png';
import image2 from '../../assets/banner-image/img2.png';
import image3 from '../../assets/banner-image/img3.png';
import { Carousel } from 'react-responsive-carousel';

const slides = [
    {
        img: image1,
        title: "Expiry Tracking in Your Pocket",
        description:
            "Access your food inventory anytime, anywhere. Get timely alerts before items expire and plan your grocery shopping with ultimate convenience.",
    },
    {
        img: image2,
        title: "Smart Kitchen, Zero Waste",
        description:
            "Effortlessly track your pantry, monitor expiry dates, and minimize food waste. Simplify your kitchen tasks and save money daily.",
    },
    {
        img: image3,
        title: "Freshness Locked, Health Unlocked",
        description:
            "Keep your food fresh and organized. Know exactly what to use next and embrace a healthier lifestyle with smart food management.",
    },
];

const Banner = () => {
    return (
        <div className="relative">
            <Carousel
                autoPlay
                infiniteLoop
                showThumbs={false}
                showStatus={false}
                interval={4000}
                className="text-white"
            >
                {slides.map((slide, index) => (
                    <div key={index} className="relative h-[280px] md:h-[600px] w-full overflow-hidden">
                        {/* Background Image */}
                        <img
                            src={slide.img}
                            alt={slide.title}
                            className="w-full md:h-full object-cover brightness-[0.7]"
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10"></div>

                        {/* Text Content */}
                        <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 md:px-20 space-y-4">
                            <h2 className="text-2xl md:text-5xl font-extrabold drop-shadow-lg">
                                {slide.title}
                            </h2>
                            <p className="max-w-2xl text-sm md:text-lg drop-shadow-md leading-relaxed">
                                {slide.description}
                            </p>
                            <button className="mt-4 bg-white text-black px-6 py-2 rounded-full font-semibold shadow-md hover:bg-gray-200 transition-all duration-300">
                                Explore More
                            </button>
                        </div>
                    </div>
                ))}
            </Carousel>
        </div>
    );
};

export default Banner;
