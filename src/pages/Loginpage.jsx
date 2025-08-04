import Styles from './pagesstyles/Loginpage.module.css';
import React, { useState } from 'react';
import { FaUser, FaLock } from 'react-icons/fa';

function Loginpage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        console.log('Submitted:', { username, password });
    }

    return (
        <section className={Styles.Loginsection}>
            <div className={Styles.formulairecontainer}>
                <div className={Styles.header}>
                    <h2>LOGIN</h2>
                    <p className={Styles.welcomeText}>Welcome back! Please enter your credentials</p>
                </div>
                
                <form method='post' id='Login' className={Styles.form} onSubmit={handleSubmit}>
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
                        <FaLock className={Styles.inputIcon} />
                        <input 
                            type='password' 
                            id='userpassword' 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            minLength="8"
                            placeholder='Password' 
                            required
                        />
                    </div>

                    <div className={Styles.options}>
                        <label className={Styles.rememberMe}>
                            <input type='checkbox' />
                            Remember me
                        </label>
                        <a href="#" className={Styles.forgotPassword}>
                            Forgot password?
                        </a>
                    </div>

                    <button type='submit' className={Styles.btn}>LOGIN</button>

                    <div className={Styles.signupPrompt}>
                        Don't have an account? <a href="/signup">Sign up</a>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Loginpage;