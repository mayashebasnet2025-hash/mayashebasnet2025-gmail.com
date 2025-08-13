import React from 'react';
import Iphone from '../assets/icons/Iphone.svg';
import AppleLogo from '../assets/icons/Applelogo.svg';
const Banner = () => {
  const bannerStyle = {
    backgroundColor: '#000',
    color: '#fff',
    borderRadius: '8px',
    padding: '2.5rem 3rem',
    margin: '32px auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    maxWidth: '1100px',
    minHeight: '300px',
    boxSizing: 'border-box',
    boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
  };

  const leftContent = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    maxWidth: '50%',
    gap: '0.5rem',
  };

  const heading = {
    fontSize: '2.8rem',
    fontWeight: 'bold',
    margin: '10px 0',
    lineHeight: '1.1',
  };

  const subText = {
    color: '#ccc',
    fontSize: '1.1rem',
    marginBottom: '10px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: 500,
  };

  const shopNowStyle = {
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: '1.1rem',
    textDecoration: 'underline',
    cursor: 'pointer',
    margin: '18px 0 0 0',
    width: 'fit-content',
    padding: 0,
  };

  const imageStyle = {
    maxWidth: '350px',
    height: 'auto',
    objectFit: 'contain',
    display: 'block',
  };

  const dotsStyle = {
    display: 'flex',
    gap: '6px',
    marginTop: '24px',
  };

  const dot = (active = false) => ({
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: active ? '#f44' : '#888',
    cursor: 'pointer',
    transition: 'background 0.2s',
  });

  return (
    <div style={bannerStyle}>
      <div style={leftContent}>
        <span style={subText}>
          <img src={AppleLogo} alt="Apple logo" style={{ width: 24, height: 100, verticalAlign: 'middle' }} />
          iPhone 14 Series
        </span>
        <h2 style={heading}>Up to 10%<br />off Voucher</h2>
        <button style={shopNowStyle}>Shop Now 2192</button>
        <div style={dotsStyle}>
          <div style={dot()}></div>
          <div style={dot()}></div>
          <div style={dot(true)}></div> 
          <div style={dot()}></div>
        </div>
      </div>
      <div>
        <img
          src={Iphone}
          alt="Iphone"
          style={imageStyle}
        />
      </div>
    </div>
  );
};

export default Banner;
