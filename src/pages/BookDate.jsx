import { useState } from "react";
import Button from "../components/Button";
import sendEmail from "../utils/sendEmail";

const BookDate = () => {
    const [bookedBy, setBookedBy] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!bookedBy || !date || !time) {
            setError("Please fill everything in ❤️");
            return;
        }

        try {
            setLoading(true);

            await sendEmail({
                bookedBy,
                date,
                time,
            });

            setSuccess(
                bookedBy === "her"
                    ? "Awww... you're ready for our date! ❤️🥰"
                    : "Date booked for my favorite person! ❤️🥰"
            );
        } catch (err) {
            setError(
                err.message || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 px-4 py-8">
            <div className="w-full max-w-md rounded-[2rem] bg-white/80 p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <div className="mb-6 text-center">
                    <div className="mb-3 text-5xl">📅❤️</div>

                    <p className="text-sm uppercase tracking-[0.25em] text-rose-400">
                        One More Thing
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-rose-700">
                        Let's Book Our Date
                    </h1>

                    <p className="mt-2 text-rose-500">
                        Because I think we deserve some us-time. 🥰
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-rose-700">
                            Who is booking our date? ❤️
                        </label>

                        <select
                            value={bookedBy}
                            onChange={(e) => setBookedBy(e.target.value)}
                            className="
      w-full
      rounded-2xl
      border
      border-rose-200
      bg-white
      px-4
      py-3
      text-rose-700
      outline-none
      focus:border-rose-400
      focus:ring-2
      focus:ring-rose-200
    "
                        >
                            <option value="">Choose one...</option>
                            <option value="kushal">
                                Kushal is booking ❤️
                            </option>
                            <option value="her">
                                She is booking ❤️
                            </option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-rose-700">
                            Pick our date
                        </label>

                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            min={new Date().toISOString().split("T")[0]}
                            className="
                w-full
                rounded-2xl
                border
                border-rose-200
                bg-white
                px-4
                py-3
                text-rose-700
                outline-none
                focus:border-rose-400
                focus:ring-2
                focus:ring-rose-200
              "
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-rose-700">
                            Pick our time
                        </label>

                        <input
                            type="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="
                w-full
                rounded-2xl
                border
                border-rose-200
                bg-white
                px-4
                py-3
                text-rose-700
                outline-none
                focus:border-rose-400
                focus:ring-2
                focus:ring-rose-200
              "
                        />
                    </div>

                    {error && (
                        <div className="rounded-2xl bg-rose-50 p-3 text-center text-sm font-medium text-rose-600">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="rounded-2xl bg-pink-50 p-4 text-center text-sm font-semibold text-rose-600">
                            {success}
                        </div>
                    )}

                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 text-lg"
                    >
                        {loading ? "Booking... 💕" : "Book Our Date ❤️"}
                    </Button>
                </form>
            </div>
        </main>
    );
};

export default BookDate;