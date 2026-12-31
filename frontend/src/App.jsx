import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Library from "./pages/Library/Library";
import BookDetail from "./pages/BookDetail/BookDetail";
import Statistics from "./pages/Statistics/Statistics";

function App() {
  return (
    <>
      <Header />
      
      <div className="app">
        <Routes>
          <Route path="/statistics" element={<Statistics />} />
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/library"
            element={<Library />}
          />

          <Route
            path="/book/:id"
            element={<BookDetail />}
          />
        </Routes>

      </div>
    </>
  );
}

export default App;
