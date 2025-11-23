import "./App.css";
import Header from "./components/Header";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import ProductsList from "./pages/ProductsList";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/Langtheme";
import Register from "./pages/Register";
// import { useState } from "react";

function App() {
  return (
    <>
      <BrowserRouter>
        <LanguageProvider>
          <Header />
          <div className="container my-5">
            <Routes>
              <Route path="/" element={<ProductsList />} />
              <Route path="/product-details/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </LanguageProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
