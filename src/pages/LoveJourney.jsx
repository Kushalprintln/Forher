import { useState } from "react";
import journeyData from "../data/journeyData";
import Button from "../components/Button";
import YesNoButtons from "../components/YesNoButtons";
import RunawayButton from "../components/RunawayButton";

const LoveJourney = ({ onComplete }) => {
    const [step, setStep] = useState(1);
    const [password, setPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [extraMessage, setExtraMessage] = useState("");

    const currentScreen = journeyData[step];

    const goNext = () => {
        setExtraMessage("");

        if (step >= 9) {
            onComplete();
            return;
        }

        setStep((prev) => prev + 1);
    };

    const handlePassword = () => {
        const correctPassword = import.meta.env.VITE_LOVE_PASSWORD;

        if (password === correctPassword) {
            setPasswordError("");
            setStep(2);
            return;
        }

        setPasswordError("Hmm... that's not the secret number 🥺");
    };

    const handleNo = () => {
        if (step === 3) {
            setExtraMessage("I know you are 😌❤️");
        }

        if (step >= 7) {
            return;
        }

        goNext();
    };

    const handleYes = () => {
        goNext();
    };

    const renderContent = () => {
        if (currentScreen.type === "password") {
            return (
                <div className="flex w-full flex-col items-center gap-4">
                    {/* Hint */}
                    <div
                        className="
          rounded-full
          border border-white/40
          bg-white/20
          px-5
          py-2
          text-sm
          font-medium
          text-white
          shadow-lg
          backdrop-blur-sm
        "
                    >
                        💡 Hint: It's your phone PIN
                    </div>

                    {/* Password Input */}
                    <div className="flex w-full max-w-[280px] flex-col items-center gap-3">
                        <input
                            type="password"
                            inputMode="numeric"
                            value={password}
                            maxLength={6}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setPasswordError("");
                            }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handlePassword();
                                }
                            }}
                            placeholder="Enter PIN"
                            className="
            w-full
            rounded-full
            border
            border-white/50
            bg-white/25
            px-6
            py-3
            text-center
            text-lg
            font-semibold
            tracking-[0.45em]
            text-white
            placeholder:text-white/80
            shadow-xl
            backdrop-blur-sm
            outline-none
            transition-all
            duration-300
            focus:border-white
            focus:bg-white/35
            focus:ring-2
            focus:ring-white/30
          "
                        />

                        {/* Error */}
                        {passwordError && (
                            <p className="rounded-full bg-rose-900/30 px-4 py-2 text-center text-sm font-medium text-white backdrop-blur-sm">
                                {passwordError}
                            </p>
                        )}

                        {/* Enter Button */}
                        <Button
                            onClick={handlePassword}
                            className="
            min-w-[150px]
            border
            border-white/30
            bg-rose-500/90
            px-7
            py-3
            text-base
            shadow-xl
            shadow-rose-900/20
            hover:bg-rose-600
          "
                        >
                            Enter ❤️
                        </Button>
                    </div>
                </div>
            );
        }
        if (currentScreen.type === "welcome") {
            return (
                <div className="flex w-full flex-col items-center gap-5 px-5 text-center">
                    <h1
                        className="
          text-3xl
          font-bold
          text-white
          drop-shadow-[0_3px_8px_rgba(0,0,0,0.45)]
        "
                    >
                        {currentScreen.title}
                    </h1>

                    <p
                        className="
          max-w-sm
          text-lg
          font-medium
          text-white
          drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]
        "
                    >
                        {currentScreen.message}
                    </p>

                    <Button
                        onClick={goNext}
                        className="mt-2
                                border
                                border-white/30
                                bg-rose-500/90
                                px-7
                                py-3
                                shadow-xl
                                shadow-rose-900/20
                                hover:bg-rose-600"
                    >
                        Open Your Surprise 💌
                    </Button>
                </div>
            );
        }
        if (currentScreen.type === "question") {
            return (
                <div className="flex w-full flex-col items-center gap-5 px-5 text-center">
                    <h1
                        className="
          max-w-sm
          text-2xl
          font-bold
          text-white
          drop-shadow-[0_3px_8px_rgba(0,0,0,0.5)]
        "
                    >
                        {currentScreen.title}
                    </h1>

                    {extraMessage && (
                        <p
                            className="
            text-lg
            font-semibold
            text-white
            animate-pulse
            drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]
          "
                        >
                            {extraMessage}
                        </p>
                    )}

                    <YesNoButtons
                        yesText={currentScreen.yesText}
                        noText={currentScreen.noText}
                        onYes={handleYes}
                        onNo={handleNo}
                    />
                </div>
            );
        }

        if (currentScreen.type === "runaway") {
            return (
                <div className="flex w-full flex-col items-center gap-6 px-5 text-center">
                    <h1
                        className="
          max-w-sm
          text-2xl
          font-bold
          text-white
          drop-shadow-[0_3px_8px_rgba(0,0,0,0.5)]
        "
                    >
                        {currentScreen.title}
                    </h1>

                    <div className="relative flex min-h-[140px] w-full items-center justify-center gap-6">
                        <Button
                            onClick={handleYes}
                            className="
            relative
            z-20
            border
            border-white/30
            bg-rose-500/90
            shadow-xl
            shadow-black/20
            hover:bg-rose-600
          "
                        >
                            {currentScreen.yesText}
                        </Button>

                        <RunawayButton onClick={handleNo}>
                            {currentScreen.noText}
                        </RunawayButton>
                    </div>
                </div>
            );
        }

        if (currentScreen.type === "finalQuestion") {
            return (
                <div className="flex w-full flex-col items-center gap-5 px-5 text-center">
                    <h1
                        className="
          max-w-sm
          text-3xl
          font-bold
          text-white
          drop-shadow-[0_3px_8px_rgba(0,0,0,0.5)]
        "
                    >
                        {currentScreen.title}
                    </h1>

                    <p
                        className="
          max-w-sm
          text-lg
          font-medium
          text-white
          drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]
        "
                    >
                        {currentScreen.message}
                    </p>

                    <Button
                        onClick={handleYes}
                        className="
          mt-2
          min-w-[180px]
          border
          border-white/30
          bg-rose-500/95
          px-10
          py-4
          text-lg
          shadow-xl
          shadow-black/20
          hover:bg-rose-600
          hover:scale-110
        "
                    >
                        {currentScreen.yesText}
                    </Button>
                </div>
            );
        }

        return null;
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 px-4 py-6">
            <div className="flex min-h-[calc(100vh-3rem)] items-center justify-center">
                <div
                    className="
            relative
            flex
            aspect-[9/16]
            w-full
            max-w-[480px]
            flex-col
            justify-end
            overflow-hidden
            rounded-[2rem]
            bg-cover
            bg-center
            bg-no-repeat
            shadow-2xl
          "
                    style={{
                        backgroundImage: `url(${currentScreen.image})`,
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/5" />

                    <div className="relative z-10 flex w-full justify-center p-5">
                        {renderContent()}
                    </div>

                    <div className="pointer-events-none absolute left-4 top-4 z-10 text-2xl">
                        💕
                    </div>

                    <div className="pointer-events-none absolute right-4 top-4 z-10 text-2xl">
                        ✨
                    </div>
                </div>
            </div>
        </main>
    );
};

export default LoveJourney;