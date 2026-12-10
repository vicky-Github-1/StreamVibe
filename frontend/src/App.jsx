import { Link, Route, Routes } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer";
import Home from "../pages/Home";
import Movies from "../pages/Movies";
import MovieDetails from "../pages/MovieDetails";
import ManageMovies from "../pages/ManageMovies";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/manage" element={<ManageMovies />} />
        <Route
          path="*"
          element={
            <main className="not-found">
              <p className="eyebrow">404</p>
              <h1>Page not found</h1>
              <Link className="button button-primary" to="/">
                Back home
              </Link>
            </main>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}
