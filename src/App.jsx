import { useState } from "react";
import Memories from "./pages/Memories";
import BookDate from "./pages/BookDate";
import LoveJourney from "./pages/LoveJourney";
// import LoveJourney from "./pages/LoveJourney";
// import Memories from "./pages/Memories";
// import BookDate from "./pages/BookDate";

const App = () => {
  const [page, setPage] = useState("journey");

  if (page === "memories") {
    return (
      <Memories
        onBookDate={() => setPage("book-date")}
      />
    );
  }

  if (page === "book-date") {
    return <BookDate />;
  }

  return (
    <LoveJourney
      onComplete={() => setPage("memories")}
    />
  );
};

export default App;