import React from 'react';

const Sidebar = () => {
  return (
    <div style={{
      width: '220px',
      minHeight: 'calc(100vh - 56px)', // Adjust for navbar height if needed
      background: '#fff',
      borderRight: '1px solid #e0e0e0',
      padding: '32px 16px 20px 16px',
      fontFamily: 'Arial, sans-serif',
      boxSizing: 'border-box',
      position: 'sticky',
      top: '56px', // Height of the navbar
      zIndex: 5,
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
    }}>
      <div style={styles.menuItem}>
        <span>Woman’s Fashion</span>
        <span style={styles.arrow}>&gt;</span>
      </div>
      <div style={styles.menuItem}>
        <span>Men’s Fashion</span>
        <span style={styles.arrow}>&gt;</span>
      </div>
      <div style={styles.menuItem}>Electronics</div>
      <div style={styles.menuItem}>Home & Lifestyle</div>
      <div style={styles.menuItem}>Medicine</div>
      <div style={styles.menuItem}>Sports & Outdoor</div>
      <div style={styles.menuItem}>Baby’s & Toys</div>
      <div style={styles.menuItem}>Groceries & Pets</div>
      <div style={styles.menuItem}>Health & Beauty</div>
    </div>
  );
};

const styles = {
  menuItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    fontSize: '1rem',
    color: '#333',
    cursor: 'pointer',
    borderRadius: '4px',
    transition: 'background 0.2s',
  },
  arrow: {
    fontSize: '1rem',
    color: '#999',
  }
};

export default Sidebar;
