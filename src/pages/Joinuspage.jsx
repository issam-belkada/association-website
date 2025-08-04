import Styles from './pagesstyles/Joinuspage.module.css';
import React, { useState } from 'react';
import { FaUser, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

function Joinuspage() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        address: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
    };

    return (
        <section className={Styles.Joinussection}>
            <div className={Styles.formulairecontainer}>
                <div className={Styles.header}>
                    <h2>Become a Volunteer</h2>
                    <p className={Styles.subtitle}>Join our team and make a difference in your community</p>
                </div>
                
                <form onSubmit={handleSubmit} className={Styles.form}>
                    <div className={Styles.inputGroup}>
                        <FaUser className={Styles.icon} />
                        <input
                            type='text'
                            name='firstName'
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder='First Name'
                            required
                        />
                    </div>

                    <div className={Styles.inputGroup}>
                        <FaUser className={Styles.icon} />
                        <input
                            type='text'
                            name='lastName'
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder='Last Name'
                            required
                        />
                    </div>

                    <div className={Styles.inputGroup}>
                        <FaPhone className={Styles.icon} />
                        <input
                            type='tel'
                            name='phone'
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder='Phone Number'
                            required
                        />
                    </div>

                    <div className={Styles.inputGroup}>
                        <FaEnvelope className={Styles.icon} />
                        <input
                            type='email'
                            name='email'
                            value={formData.email}
                            onChange={handleChange}
                            placeholder='Email Address'
                            required
                        />
                    </div>

                    <div className={Styles.inputGroup}>
                        <FaMapMarkerAlt className={Styles.icon} />
                        <input
                            type='text'
                            name='address'
                            value={formData.address}
                            onChange={handleChange}
                            placeholder='Full Address'
                            required
                        />
                    </div>

                    <div className={Styles.terms}>
                        <input type='checkbox' id='terms' required />
                        <label htmlFor='terms'>I agree to the terms and conditions</label>
                    </div>

                    <button type='submit' className={Styles.btn}>SUBMIT APPLICATION</button>
                </form>
            </div>
        </section>
    )
}

export default Joinuspage;