import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Cars from "./pages/Cars";
import Contact from "./pages/Contact";
import Reviews from "./pages/Reviews";
import CarDetails from "./pages/CarDetails";

import Services from "./pages/services/Services";
import Insurance from "./pages/services/Insurance";
import Finance from "./pages/services/Finance";
import Maintenance from "./pages/services/Maintenance";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/cars" element={<Cars />} />

        <Route path="/cars/:id" element={<CarDetails />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/reviews" element={<Reviews />} />

        <Route path="/services" element={<Services />}>
          <Route path="insurance" element={<Insurance />} />
          <Route path="finance" element={<Finance />} />
          <Route path="maintenance" element={<Maintenance />} />
        </Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;