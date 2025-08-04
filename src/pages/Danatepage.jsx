import React, { useState } from 'react';
import Styles from './pagesstyles/Donatepage.module.css';
import { FaCreditCard, FaTshirt, FaUtensils, FaHandHoldingHeart } from 'react-icons/fa';

function Donatepage() {
  const [donationType, setDonationType] = useState('money');
  const [amount, setAmount] = useState('');
  const [cardInfo, setCardInfo] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });
  const [itemDescription, setItemDescription] = useState('');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const donationData = {
      type: donationType,
      donor: donorInfo,
      contribution: donationType === 'money' ? 
        { amount, cardInfo } : 
        { description: itemDescription }
    };
    console.log('Donation submitted:', donationData);

    alert('Thank you for your donation!');
  };

          return (
    <section className={Styles.donationSection}>
      <div className={Styles.donationContainer}>
        <h2><FaHandHoldingHeart className={Styles.headerIcon} /> Make a Donation</h2>
        <p className={Styles.subtitle}>Choose how you want to contribute to our cause</p>

        <form onSubmit={handleSubmit} className={Styles.donationForm}>

          <div className={Styles.donationType}>
            <h3>Donation Type</h3>
            <div className={Styles.typeOptions}>
              <label className={donationType === 'money' ? Styles.active : ''}>
                <input 
                  type="radio" 
                  name="donationType" 
                  value="money" 
                  checked={donationType === 'money'}
                  onChange={() => setDonationType('money')}
                />
                <FaCreditCard /> Monetary
              </label>

              <label className={donationType === 'clothes' ? Styles.active : ''}>
                <input 
                  type="radio" 
                  name="donationType" 
                  value="clothes" 
                  checked={donationType === 'clothes'}
                  onChange={() => setDonationType('clothes')}
                />
                <FaTshirt /> Clothes
              </label>

              <label className={donationType === 'food' ? Styles.active : ''}>
                <input 
                  type="radio" 
                  name="donationType" 
                  value="food" 
                  checked={donationType === 'food'}
                  onChange={() => setDonationType('food')}
                />
                <FaUtensils /> Food
              </label>

              <label className={donationType === 'other' ? Styles.active : ''}>
                <input 
                  type="radio" 
                  name="donationType" 
                  value="other" 
                  checked={donationType === 'other'}
                  onChange={() => setDonationType('other')}
                />
                <FaHandHoldingHeart /> Other
              </label>
            </div>
          </div>

          {donationType === 'money' ? (
            <div className={Styles.moneyDonation}>
              <div className={Styles.formGroup}>
                <label htmlFor='amountid'>Amount DA</label>
                <input 
                  type="number" 
                  id='amountid'
                  value={amount} 
                  onChange={(e) => setAmount(e.target.value)} 
                  placeholder="Enter amount on DA" 
                  required 
                />
              </div>

              <div className={Styles.cardDetails}>
                <h4>Card Information</h4>
                <div className={Styles.formGroup}>
                  <label htmlFor='cartid'>Card Number</label>
                  <input 
                    type="text" 
                    value={cardInfo.number} 
                    onChange={(e) => setCardInfo({...cardInfo, number: e.target.value})} 
                    placeholder="1234 5678 9012 3456" 
                    id='cartid'
                    required 
                  />
                </div>

                <div className={Styles.cardRow}>
                  <div className={Styles.formGroup}>
                    <label htmlFor='expdateid'>Expiry Date</label>
                    <input 
                      type="text" 
                      value={cardInfo.expiry} 
                      onChange={(e) => setCardInfo({...cardInfo, expiry: e.target.value})} 
                      placeholder="MM/YY" 
                      id='expdateid'
                      required 
                    />
                  </div>

                  <div className={Styles.formGroup}>
                    <label htmlFor='cvvid'>CVV</label>
                    <input 
                      type="text" 
                      value={cardInfo.cvv} 
                      onChange={(e) => setCardInfo({...cardInfo, cvv: e.target.value})} 
                      placeholder="123" 
                      id='cvvid'
                      required 
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className={Styles.itemDonation}>
              <div className={Styles.formGroup}>
                <label htmlFor='desctiptionid'>Describe what you're donating</label>
                <textarea 
                  value={itemDescription} 
                  onChange={(e) => setItemDescription(e.target.value)} 
                  placeholder={`Describe the ${donationType} you're donating...`} 
                  id='descriptionid'
                  required 
                />
                <p className={Styles.note}>
                  {donationType === 'clothes' && 'Please specify type, size, and condition'}
                  {donationType === 'food' && 'Please specify type and expiration date if applicable'}
                  {donationType === 'other' && 'Please be as specific as possible'}
                </p>
              </div>
            </div>
          )}

          <div className={Styles.donorInfo}>
            <h3>Your Information</h3>
            <div className={Styles.formGroup}>
              <label htmlFor='nameid'>Full Name</label>
              <input 
                type="text" 
                value={donorInfo.name} 
                onChange={(e) => setDonorInfo({...donorInfo, name: e.target.value})} 
                placeholder="Your name" 
                id='nameid'
                required 
              />
            </div>

            <div className={Styles.formRow}>
              <div className={Styles.formGroup}>
                <label htmlFor='emailid'>Email</label>
                <input 
                  type="email" 
                  value={donorInfo.email} 
                  onChange={(e) => setDonorInfo({...donorInfo, email: e.target.value})} 
                  placeholder="your@email.com" 
                  id='emailid'
                  required 
                />
              </div>

              <div className={Styles.formGroup}>
                <label htmlFor='phoneid'>Phone Number</label>
                <input 
                  type="tel" 
                  value={donorInfo.phone} 
                  onChange={(e) => setDonorInfo({...donorInfo, phone: e.target.value})} 
                  placeholder="Phone number" 
                  id='phoneid'
                />
              </div>
            </div>
          </div>

          <button type="submit" className={Styles.submitButton}>
            Submit Donation
          </button>
        </form>
      </div>
    </section>
  );
}

export default Donatepage;