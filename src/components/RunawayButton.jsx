import { useEffect, useRef, useState } from "react";

const RunawayButton = ({ children, onClick }) => {
  const buttonRef = useRef(null);

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const moveButton = () => {
    if (isMobile) {
      return;
    }

    const button = buttonRef.current;

    if (!button) return;

    const maxX = Math.min(window.innerWidth / 2 - 100, 180);
    const maxY = Math.min(window.innerHeight / 2 - 100, 250);

    const randomX = Math.random() * maxX * 2 - maxX;
    const randomY = Math.random() * maxY * 2 - maxY;

    setPosition({
      x: randomX,
      y: randomY,
    });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onMouseEnter={moveButton}
      onClick={onClick}
      className={`
        rounded-full
        bg-white
        text-rose-500
        border
        border-rose-200
        font-semibold
        shadow-lg
        transition-all
        duration-300
        active:scale-95

        ${
          isMobile
            ? "scale-75 px-4 py-2 text-sm"
            : "px-6 py-3 hover:scale-90"
        }
      `}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    >
      {children}
    </button>
  );
};

export default RunawayButton;