import React from 'react';
import Hero from '../Components/Hero/Hero';
import Aboutus from '../Components/about_us_section/Aboutus';
import Activities from '../Components/activities/Activities';
import Events from '../Components/Events/Events';
import Team from '../Components/Team/Team';
import News from '../Components/News/News';
import Contact from '../Contact/Contact';

function Homepage() {
  return (
    <>
      <Hero />
      <Aboutus />
      <Activities />
      <Events />
      <Team />
      <News/>
      <Contact/>
    </>
  );
}

export default Homepage;