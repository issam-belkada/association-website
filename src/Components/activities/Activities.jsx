import React from 'react';
import Styles from './Activities.module.css';
import activitiesData from '../../data/activities.json';

import educationImage from '../../assets/education.jpg';

import waterImage from '../../assets/water.jpg';
import healthcareImage from '../../assets/healthcare.jpg';
import ramadanImage from '../../assets/ramadan.jpg';
import environmentImage from '../../assets/environment.jpg';
import disasterReliefImage from '../../assets/disaster-relief.jpg';

import { Link } from 'react-router-dom';


const imageMap = {
  'education.jpg': educationImage,
  'water.jpg': waterImage,
  'healthcare.jpg': healthcareImage,
  'ramadan.jpg': ramadanImage,
  'environment.jpg': environmentImage,
  'disaster-relief.jpg': disasterReliefImage,
};

function Activities() {
  return (
    <section id="activities" className={Styles.activities}>
      <h1>Our Activities</h1>
      <p>Through our various projects, we aim to create a positive and lasting impact in the communities we serve. Here are some of our key activities.</p>

      <div className={Styles.cards}>
        {activitiesData.map((activity) => (
          <div key={activity.id} className={Styles.card}>
            <img
              src={imageMap[activity.image]}
              alt={activity.title}
              className={Styles.cardImage}
            />
            <h2>{activity.title}</h2>
            <p>{activity.description}</p>
            <ul>
              {activity.goals.map((goal, index) => (
                <li key={index}>{goal}</li>
              ))}
            </ul>
            <p><strong>Results:</strong> {activity.results}</p>
            <button className={Styles.getinvolvedbtn}><Link to='/Joinus'>{activity.buttonText}</Link></button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Activities;