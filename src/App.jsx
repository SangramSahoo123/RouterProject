import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home"
import AboutUs from "./pages/about"
import ServicePage from './pages/service';
import GalleryPage from './pages/gallery';
import ContactPage from './pages/contact';
import Header from './components/header/header';
import FooterSection from './components/footer/footer';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>


          <Route index element={<Home />} />
          <Route path="/AboutUs" element={< AboutUs />} />
          <Route path="/ServicePage" element={<ServicePage />} />
          <Route path="/GalleryPage" element={<GalleryPage />} />
          <Route path="/ContactPage" element={<ContactPage />} />

        </Routes>
        <FooterSection />
      </BrowserRouter>


    </>
  )
}

export default App
