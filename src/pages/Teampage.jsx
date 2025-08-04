import React, { useEffect, useState } from 'react';
import teamData from '../data/team.json';
import Styles from '../components/Team/Team.module.css';
import { Link } from 'react-router-dom';

function Teampage() {
  const teamMembers = teamData; 
  const [images, setImages] = useState({});

  useEffect(() => {
    const loadImages = async () => {
      const loadedImages = {};
      for (const member of teamMembers) {
        try {
          const image = await import(`../assets/${member.image}`);
          loadedImages[member.image] = image.default;
        } catch (error) {
          console.error(`Failed to load image: ${member.image}`, error);
        }
      }
      setImages(loadedImages);
    };

    loadImages();
  }, [teamMembers]);

  return (
    <section className={Styles.team} id='team'>
      <h1 className={Styles.sectiontitle}>Our Team</h1>
      <div className={Styles.cards}>
        {teamMembers.map((member) => (
          <div key={member.id} className={Styles.card}>
            <img src={images[member.image]} alt={member.name} className={Styles.teamimg} />
            <h2 className={Styles.name}>{member.name}</h2>
            <p className={Styles.role}>{member.role}</p>
          </div>
        ))}
      </div>
      <button className={Styles.showmorebtn}>
        <Link to="/#team">Go back</Link>
      </button>
    </section>
  );
}

export default Teampage;