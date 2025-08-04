
import Styles from './Contact.module.css';
import {useState} from 'react';

function Contact() {

  const [contactinfo , setContactInfo] = useState({
     fullname:'',
     emailaddress :'',
     phone:'',
     message:'',
  })
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted!');
    console.log('userinfo' ,contactinfo);
  };

  return (
    <section className={Styles.contactsection} id="contact">
      <h1 className={Styles.sectionTitle}>Contact Us</h1>
      <div className={Styles.contactContainer}>
        <div className={Styles.contactIntro}>
          <h2 className={Styles.contactSubtitle}>Get in Touch</h2>
          <p className={Styles.contactDescription}>
            Have questions or want to get involved? Send us a message and we'll respond as soon as possible.
          </p>
        </div>
        
        <form 
          onSubmit={handleSubmit}
          className={Styles.contactForm}
          aria-labelledby="form-title"
        >
          <h2 id="form-title" className={Styles.visuallyHidden}>Contact Form</h2>
          
          <div className={Styles.formGroup}>
            <label htmlFor="name" className={Styles.formLabel}>Full Name</label>
            <input type="text" id="name" name="name" value={contactinfo.fullname} onChange={(e)=> setContactInfo((prev)=> ({...prev, 'fullname':e.target.value}))} placeholder="Your name" className={Styles.formInput} required
            />
          </div>
          
          <div className={Styles.formGroup}>
            <label htmlFor="email" className={Styles.formLabel}>Email Address</label>
            <input type="email" id="email" name="email" value={contactinfo.emailaddress} onChange={(e)=> setContactInfo((prev)=> ({...prev, 'emailaddress':e.target.value}))} placeholder="somthing@exemple.com" className={Styles.formInput} required
            />
          </div>
          <div className={Styles.formGroup}>
            <label htmlFor="Phone" className={Styles.formLabel}>Phone number</label>
            <input type="tel" id="Phone" name="phonenumber" value={contactinfo.phone} onChange={(e)=> setContactInfo((prev)=> ({...prev, 'phone':e.target.value}))} placeholder="Phone number" className={Styles.formInput} required
            />
          </div>
          
          <div className={Styles.formGroup}>
            <label htmlFor="message" className={Styles.formLabel}>Your Message</label>
            <textarea id="message" name="message" value={contactinfo.message} onChange={(e)=> setContactInfo((prev)=> ({...prev, 'message':e.target.value}))} placeholder="Type your message here..." className={`${Styles.formInput} ${Styles.formTextarea}`} rows="6" required
            />
          </div>
          
          <button type="submit" className={Styles.submitButton}>
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;



