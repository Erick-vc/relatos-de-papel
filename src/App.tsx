import { Routes, Route } from "react-router";
import LandingPage from "./pages/Landing";
import LoginPage from "./pages/Login";
import HomePage from "./pages/Home";
import BookDetailPage from "./pages/BookDetail";
import CheckoutPage from "./pages/Checkout";
import ProfilePage from "./pages/Profile";


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/libros" element={<HomePage />} />
      <Route path="/libros/:id" element={<BookDetailPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/perfil" element={<ProfilePage />} />
    </Routes>
  );
};

export default App;
