import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar';
import './App.css';
import Home from './components/pages/Home';
import Footer from './components/Footer';
import "./style.scss";
import { useContext } from "react";
import { DarkModeContext } from "./components/darkModeContext";
import ComicDetails from "./components/pages/ComicDetails";
import Viewer from "./components/pages/Viewer";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";





function App() {
 
  const { darkMode } = useContext(DarkModeContext);
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
    <div className={`theme-${darkMode ? "dark" : "light"}`}>
      <title>D-man</title>
      <HashRouter>
        <Navbar />
        
        <Routes>
          
          <Route path="/" element={<ComicDetails />} />
          <Route path="/viewer/episode/:chapterId" element={<Viewer />} />
          
          
        </Routes>
        <Footer/>
      </HashRouter>
      
    </div>
    </QueryClientProvider>
   
  );
}

export default App;