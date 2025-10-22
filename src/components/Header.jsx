import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import styles from '../styles/Header.module.scss';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link to="/">
            <img src="/images/ic-logo.png" alt="Logo" />
            <span>ECME</span>
          </Link>
        </div>
        
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>Home</Link>
          <Link to="/users" className={styles.navLink}>Users</Link>
        </nav>
        
        <div className={styles.userSection}>
          <div className={styles.userInfo}>
            <img 
              src="/images/ic-user.png" 
              alt="User" 
              className={styles.userAvatar}
            />
            <span className={styles.username}>{user?.username}</span>
          </div>
          <button onClick={handleLogout} className={styles.logoutButton}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
