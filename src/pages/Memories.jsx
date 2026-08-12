import Carousel from "../components/Carousel";
import Button from "../components/Button";

const Memories = ({ onBookDate }) => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 px-4 py-10">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-rose-400">
            Our Little Story
          </p>

          <h1 className="mt-2 text-4xl font-bold text-rose-700">
            Our Memories ❤️
          </h1>

          <p className="mt-2 text-rose-500">
            A few little moments that mean a lot to me.
          </p>
        </div>

        <Carousel />

        <div className="mt-4">
          <Button
            className="px-8 py-4 text-lg"
            onClick={onBookDate}
          >
            Book Our Date 📅❤️
          </Button>
        </div>
      </div>
    </main>
  );
};

export default Memories;