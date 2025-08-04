import React, { useEffect, useState } from 'react';
import eventsdata from '../../data/events.json';
import Styles from './Events.module.css'


function Events ()
{
    const events = eventsdata.slice(0 , 6)
    const [images, setImages] = useState({});

  useEffect(() => {
    const loadImages = async () => {
      const loadedImages = {};
      for (const event of events) {
        const image = await import(`../../assets/${event.image}`);
        loadedImages[event.image] = image.default;
      }
      setImages(loadedImages);
    };

    loadImages();
  }, []);

    return(
        <section className={Styles.events} id='events'>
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
            <button className={Styles.showmorebtn}><a href='allEvent'>Show more</a></button>
        </section>
    )

}
export default Events;



