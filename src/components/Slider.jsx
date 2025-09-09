import React, { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Slider.css";

const cards = [
  {
    title: "Casual Denim Style",
    image: "/images/1.jpg",
    desc: "Classic denim jacket with a red tee.",
  },
  {
    title: "Urban Denim Over Shirt",
    image: "/images/2.jpg",
    desc: "Street-ready denim look with sunglasses.",
  },
  {
    title: "White Jacket Look",
    image: "/images/3.jpg",
    desc: "Crisp white jacket with casual vibes.",
  },
  {
    title: "Monochrome Jacket",
    image: "/images/4.jpg",
    desc: "Stylish black and white jacket.",
  },
  {
    title: "Elegant Suit",
    image: "/images/5.jpg",
    desc: "Formal and refined outfit.",
  },
  {
    title: "Beige Jacket",
    image: "/images/6.jpg",
    desc: "Soft beige jacket with white tee.",
  },
  {
    title: "Tee + Light Jacket",
    image: "/images/7.jpg",
    desc: "Relaxed everyday style.",
  },
  {
    title: "Black Leather Jacket",
    image: "/images/8.jpg",
    desc: "Classic black leather for men.",
  },
  {
    title: "Streetwear Tee",
    image: "/images/9.jpg",
    desc: "Trendy oversized white tee.",
  },
  {
    title: "Casual Watch Look",
    image: "/images/10.jpg",
    desc: "Man showcasing a casual wristwatch.",
  },
  {
    title: "Formal Watch Style",
    image: "/images/11.jpg",
    desc: "Elegant wristwatch with a blazer.",
  },
  {
    title: "Sporty Casual Outfit",
    image: "/images/12.jpg",
    desc: "Modern sporty streetwear with jacket.",
  },
];
const Slider = () => {
  const swiperRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space") {
        e.preventDefault(); 
        if (!swiperRef.current) return;

        if (isPlaying) {
          swiperRef.current.swiper.autoplay.stop();
        } else {
          swiperRef.current.swiper.autoplay.start();
        }
        setIsPlaying(!isPlaying);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying]);

  return (
    <div className="slider-container">
      <Swiper
        ref={swiperRef}
        modules={[Autoplay, Navigation, Pagination]}
        spaceBetween={250}
        slidesPerView={4}
        loop={true}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 1500,
          disableOnInteraction: false,
        }}
        speed={2000}
      >
        {cards.map((card, index) => (
          <SwiperSlide key={index}>
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -20,
                scale: 1.05,
                boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
              }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="card-image-wrapper">
                <img src={card.image} alt={card.title} className="card-image" />
                <div className="card-overlay">
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;






