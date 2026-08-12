import { useState } from "react";
import carouselData from "../data/carouselData";

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselData.length);
  };

  const previous = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + carouselData.length) % carouselData.length
    );
  };

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="relative w-full max-w-[420px] overflow-hidden rounded-3xl shadow-2xl">
        <img
          src={carouselData[currentIndex].image}
          alt={`Memory ${currentIndex + 1}`}
          className="aspect-[9/16] w-full object-cover"
        />

        <button
          type="button"
          onClick={previous}
          className="
            absolute
            left-3
            top-1/2
            -translate-y-1/2
            rounded-full
            bg-white/80
            px-4
            py-2
            text-xl
            text-rose-500
            shadow-lg
            backdrop-blur
            transition
            hover:bg-white
          "
        >
          ‹
        </button>

        <button
          type="button"
          onClick={next}
          className="
            absolute
            right-3
            top-1/2
            -translate-y-1/2
            rounded-full
            bg-white/80
            px-4
            py-2
            text-xl
            text-rose-500
            shadow-lg
            backdrop-blur
            transition
            hover:bg-white
          "
        >
          ›
        </button>
      </div>

      <div className="flex items-center gap-2">
        {carouselData.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentIndex(index)}
            className={`
              h-2 rounded-full transition-all
              ${
                currentIndex === index
                  ? "w-6 bg-rose-500"
                  : "w-2 bg-rose-200"
              }
            `}
          />
        ))}
      </div>

      <p className="text-sm text-rose-400">
        {currentIndex + 1} / {carouselData.length}
      </p>
    </div>
  );
};

export default Carousel;