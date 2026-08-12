const Button = ({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  className = "",
  type = "button",
}) => {
  const variants = {
    primary:
      "bg-rose-500 text-white shadow-lg shadow-rose-300/40 hover:bg-rose-600 hover:scale-105",

    secondary:
      "bg-white/90 text-rose-600 border border-rose-200 shadow-lg hover:bg-rose-50 hover:scale-105",

    danger:
      "bg-white/90 text-rose-500 border border-rose-200 shadow-lg hover:bg-rose-50",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        min-w-[120px]
        rounded-full
        px-6
        py-3
        font-semibold
        transition-all
        duration-300
        active:scale-95
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;