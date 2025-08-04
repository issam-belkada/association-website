import React from 'react';
import Styles from './Aboutus.module.css';
import teamPhoto from '../../assets/Volunteer Work.jpg'

function Aboutus() {
return (
    <section className={Styles.aboutus}>
        <h1 id='aboutus'>About us</h1>
        <div className={Styles.content}>
            <img src={teamPhoto} alt="Our Team" className={Styles.teamphoto} />
            <div className={Styles.disc}>
                <div className={Styles.whoarewe}>
                    <h1>Who Are We?</h1>
                    <p>
                        Founded in 2010, our organization is dedicated to fighting poverty by providing access to education and healthcare in underserved communities.
                    </p>
                </div>
                <div  className={Styles.ourmission}>
                    <h2>Our Mission</h2>
                    <p>
                        Our mission is to create a world where every child has access to quality education and essential healthcare.
                    </p>
                </div>
                <div className={Styles.ourstory}>
                    <h2>Our Story</h2>
                    <p>
                        It all started in 2010 with a small group of determined volunteers. Today, we have helped over 10,000 children worldwide.
                    </p>
                </div>
                <div className={Styles.ourvalues}>
                    <h2>Our Values</h2>
                    <ul>
                        <li><strong>Empathy:</strong> We listen to and understand the needs of communities.</li>
                        <li><strong>Transparency:</strong> We are accountable for every donation and action.</li>
                        <li><strong>Commitment:</strong> We act with passion and determination.</li>
                    </ul>
                </div>
            </div>
        </div>
        <section>
            <div className={Styles.somefacts}>
                <div className={Styles.fact}>
                    <h1 className={Styles.titre}>SOME FACTS</h1>
                    <p className={Styles.factdisc}>Rising Hope Association a été créée par une poignée de jeunes passionnés désireux de faire une différence. Depuis ses débuts, elle a touché plus de 1000 vies à travers des actions solidaires, tout en rassemblant des bénévoles de tous âges et de tous horizons. Chaque projet est une nouvelle aventure humaine, portée par l’envie d’apporter un peu plus d’espoir autour de nous.</p>
                </div>
                <div  className={Styles.keynumbers}>
                        <div>
                            <h3>275+</h3>
                            <p>Running <span className={Styles.span}>projects</span></p>
                        </div>
                        <div>
                            <h3>20</h3>
                            <p>Year <span className={Styles.span}>experience</span></p>
                        </div>
                        <div>
                            <h3>5750</h3>
                            <p>Success <span className={Styles.span}>projects</span></p>
                        </div>
                        <div>
                            <h3>10000+</h3>
                            <p>Children <span className={Styles.span}>educated</span></p>
                        </div>
                        <div>
                            <h3>15+</h3>
                            <p>countries</p>
                        </div>
                </div>
            </div>
            <div className={Styles.cta}>
                    <button className={Styles.volunteerBtn}><a href='/joinus'>Join us</a></button>
                    <button className={Styles.donateBtn}><a href='/Donate'>Donate Now</a></button>
                </div>
        </section>
    </section>
);
}

export default Aboutus;