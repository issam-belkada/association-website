import React from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../../assets/Charities Where Your Donation Goes the Farthest.jpg';
import Styles from './Hero.module.css';

function Hero() {
    return (
        <section id="hero" className={Styles.herosection}>
            <img 
                src={heroImage} 
                className={Styles.heroimg} 
                alt="People donating food and clothes" 
                aria-hidden="true" 
            />
            <div className={Styles.hero}>
            <h1 className={Styles.titre} aria-label="Small Efforts Can Make Big Changes">
                Small Efforts Can Make Big Changes
            </h1>
            <p className={Styles.disc}>
                Your support can change lives. Let’s <br /> 
                <span className={Styles.span}>build a brighter future together.</span>
            </p>
            <div className={Styles.btns}>
                <Link to="/Joinus" className={Styles.joinusbtn}>Join us</Link>
                <Link to="/Donate" className={Styles.donatebtn}>Donate Now</Link>
            </div>
            </div>
        </section>
    );
}

export default Hero;
