import Styles from './pagesstyles/Signuppage.module.css';
import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';

function Signuppage() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        console.log({ username, email, password, rememberMe });
    }

    const handleGoogleSignup = () => {
        console.log('Google Signup clicked');
    };

    return (
        <section className={Styles.signupsection}>
            <div className={Styles.formulairecontainer}>
                <h2>CREATE YOUR ACCOUNT</h2>
                <p className={Styles.subtitle}>Join us today and start your journey</p>

                <form method='post' className={Styles.form} onSubmit={handleSubmit}>
                    <div className={Styles.inputGroup}>
                        <FaUser className={Styles.inputIcon} />
                        <input 
                            type='text' 
                            id='usernameid' 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            placeholder='Username' 
                            required 
                        />
                    </div>

                    <div className={Styles.inputGroup}>
                        <FaEnvelope className={Styles.inputIcon} />
                        <input 
                            type='email' 
                            id='emailid' 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            placeholder='Email address' 
                            required 
                        />
                    </div>

                    <div className={Styles.inputGroup}>
                        <FaLock className={Styles.inputIcon} />
                        <input 
                            type='password' 
                            id='userpassword' 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            minLength="8"
                            placeholder='Password (min 8 characters)' 
                            required
                        />
                    </div>

                    <div className={Styles.rememberMe}>
                        <input 
                            type='checkbox' 
                            id='checkbox' 
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                        />
                        <label htmlFor='checkbox'>Remember me</label>
                    </div>

                    <button type='submit' className={Styles.btn}>Sign Up</button>

                    <div className={Styles.divider}>
                        <span>OR</span>
                    </div>

                    <button type='button' className={Styles.googleBtn} onClick={handleGoogleSignup}>
                        <FcGoogle className={Styles.googleIcon} />
                        Sign up with Google
                    </button>

                    <div className={Styles.loginPrompt}>
                        Already have an account? <a href="/login">Log in</a>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Signuppage;