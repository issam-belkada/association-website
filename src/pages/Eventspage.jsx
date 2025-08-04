




import React, { useEffect, useState } from 'react';
import eventsdata from '../data/events.json';
import Styles from '../Components/Events/Events.module.css'
import { Link } from 'react-router-dom';


function Eventspage ()
{
    const events = eventsdata
    const [images, setImages] = useState({});

  useEffect(() => {
    const loadImages = async () => {
      const loadedImages = {};
      for (const event of events) {
        const image = await import(`../assets/${event.image}`);
        loadedImages[event.image] = image.default;
      }
      setImages(loadedImages);
    };

    loadImages();
  }, []);

    return(
        <section className={Styles.events} id='allEvents'>
            <h1 className={Styles.sectiontitle}>Upcoming Events</h1>
            <div className={Styles.cards}>{
                events.map((event) => {
                    return(
                        <div key={event.id} className={Styles.card} >
                            <img src={images[event.image]} alt={event.name} className={Styles.eventimg}/>
                            <h2 className={Styles.title}>{event.title}</h2>
                            <p>{event.description}</p>
                            <p className={Styles.addr}>{event.date}</p>
                            <p className={Styles.addr}>{event.location}</p>

                        </div>
                    )
                }
                )
            }</div>
            <button className={Styles.showmorebtn}><Link to='/#events'>return</Link></button>
        </section>
    )

}
export default Eventspage;