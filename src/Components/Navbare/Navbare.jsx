import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import logoimg from '../../assets/logo.png';
import Styles from './Navbare.module.css';

function Navbare() {
  const [ismobile,setIsMobile]= useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
  },[]);

  return (
    <nav className={Styles.nav}>
      <div className={Styles.navContainer}>
        <div className={Styles.logocontiner}>
          <img src={logoimg} alt="Logo" className={Styles.logo} />
          <span className={Styles.logoText}>RISING HOPE ASSOCIATION</span>
        </div>

        <button 
          className={Styles.menuButton} 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`${Styles.navLinks} ${menuOpen ? Styles.showMenu : ''}`}>
          <ul>
            <li><a href="/#hero" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="/#aboutus" onClick={() => setMenuOpen(false)}>About us</a></li>
            <li><a href="/#activities" onClick={() => setMenuOpen(false)}>Activities</a></li>
            <li><a href="/#events" onClick={() => setMenuOpen(false)}>Events</a></li>
            <li><a href="/#team" onClick={() => setMenuOpen(false)}>Team</a></li>
            <li><a href="/#news" onClick={() => setMenuOpen(false)}>News</a></li>
            <li><a href="/#contact" onClick={() => setMenuOpen(false)}>Contact us</a></li>
          </ul>

          <div className={Styles.authButtons}>
            <a href="/login" className={Styles.loginBtn}>Login</a>
            <a href="/signup" className={Styles.signupBtn}>Sign up</a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbare;