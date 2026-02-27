import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import './App.css'
import Footer from './components/Footer';
import Header from './components/Header';
import Login from './components/Login';
import Register from './components/Register';
import MovieCatlogue from './pages/MovieCatlogue'
import Contact from './pages/Contact';

function App() {
  return (
    <>
      <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:movieId" element={<MovieDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/catlogue" element={<MovieCatlogue />} />
          <Route path="/contacts" element={<Contact />} />
        </Routes>      
      <Footer />
    </>
  );
}

export default App;