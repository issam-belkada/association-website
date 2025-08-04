import React from 'react';
import Styles from './Footer.module.css';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <footer className={Styles.footer}>
      <div className={Styles.footerContent}>
        <div className={Styles.footerSection}>
          <h3>About Us</h3>
          <p>
            We are a non-profit organization dedicated to fighting poverty and providing access to education and healthcare in underserved communities.
          </p>
        </div>

        <div className={Styles.footerSection}>
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/#aboutus">About Us</a></li>
            <li><a href="/#activities">Activities</a></li>
            <li><a href="/#events">Events</a></li>
            <li><a href="/#team">Team</a></li>
            <li><a href="/#news">News</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
        </div>

        <div className={Styles.footerSection}>
          <h3>Contact Us</h3>
          <ul>
            <li>Email: info@charity.org</li>
            <li>Phone: +123 795732855</li>
            <li>Address: 123 Charity Street, City, Country</li>
          </ul>
        </div>

        <div className={Styles.footerSection}>
          <h3>Follow Us</h3>
          <div className={Styles.socialIcons}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook className={Styles.icon} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter className={Styles.icon} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram className={Styles.icon} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className={Styles.icon} />
            </a>
          </div>
        </div>
      </div>

      <div className={Styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} Charity Organization. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;