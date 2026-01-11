import React, { useState, useEffect } from 'react';
import './App.css';
import NavBar from './Components/Navbar.jsx';
import Header from './Components/Header.jsx';
import { css } from '@emotion/react';
import PropagateLoader from 'react-spinners/PropagateLoader';
import Product from './Components/Product.jsx';
import About from './Components/About.jsx';
import Contact from './Components/Contact.jsx';

const App = () => {
  const [loading, setLoading] = useState(true); // Default to true
  const override = css`
    display: block;
    margin: 20% auto; /* Center loader */
    border-color: red;
  `;

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);
    return () => clearTimeout(timer); // Clean up the timer on unmount
  }, []);

  return (
    <div className="App">
      {loading ? (
        <PropagateLoader color="#3d2514" loading={loading} css={override} size={40} />
      ) : (
        <>
          <NavBar />
          <Header />
          <Product />
          <About />
          <Contact/>
        </>
      )}
    </div>
  );
};

export default App;
