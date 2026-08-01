import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Home from "./pages/Home";
import Library from "./pages/Library";
import BookDetail from "./pages/BookDetail";

function App() {
  return (
    <div className="app">
      <Header />

      <Routes>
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
  );
}

export default App;