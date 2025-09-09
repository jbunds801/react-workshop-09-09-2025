import './App.css'
import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import NavBar from './components/NavBar';
import SignIn from './components/SignIn';


function App() {
  const [isSignedIn, setSignedIn] = useState(false);

  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home isSignedIn={isSignedIn} setSignedIn={setSignedIn} />} />
          <Route path="/signin" element={<SignIn isSignedIn={isSignedIn} setSignedIn={setSignedIn} />} />
          <Route path="/about" element={<About />} />
          {/* <Route path='/contact' element={<Contact />} /> */}
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
