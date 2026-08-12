import Button from "./Button";

const YesNoButtons = ({
  onYes,
  onNo,
  yesText,
  noText,
}) => {
  return (
    <div className="flex items-center justify-center gap-4">
      <Button
        onClick={onYes}
        className="
          border
          border-white/30
          bg-rose-500/90
          shadow-xl
          shadow-black/20
          hover:bg-rose-600
        "
      >
        {yesText}
      </Button>

      <Button
        onClick={onNo}
        variant="secondary"
        className="
          border
          border-white/50
          bg-white/85
          text-rose-600
          shadow-xl
          shadow-black/20
          hover:bg-white
        "
      >
        {noText}
      </Button>
    </div>
  );
};

export default YesNoButtons;