import React, { useRef } from 'react'
import './login.css'

import avatar from '../Assets/avatar.png'
import email from '../Assets/email.png'
import padlock from '../Assets/padlock.png'

export const Login = () => {
  const [action, setAction]       = React.useState('Login');
  const [username, setUsername]   = React.useState('');
  const [emailInput, setEmailInput] = React.useState('');
  const [password, setPassword]   = React.useState('');
  const [errors, setErrors]       = React.useState({});

  const usernameRef = useRef(null);
  const emailRef    = useRef(null);
  const passwordRef = useRef(null);
  const submitRef   = useRef(null);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleKeyDown = (e, nextRef) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (nextRef) nextRef.current.focus();
      else submitRef.current.click();
    }
  };

  const handleSubmit = () => {
    const newErrors = {};

    if (action === 'Sign Up') {
      if (!username)                       newErrors.username = 'Username is required';
      if (!emailInput)                     newErrors.email    = 'Email is required';
      else if (!validateEmail(emailInput)) newErrors.email    = 'Enter a valid email';
      if (!password)                       newErrors.password = 'Password is required';
    } else {
      if (!emailInput)                     newErrors.email    = 'Email is required';
      else if (!validateEmail(emailInput)) newErrors.email    = 'Enter a valid email';
      if (!password)                       newErrors.password = 'Password is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    alert(action === 'Sign Up'
      ? `Successfully Signed Up as ${username}!`
      : `Logged in successfully with ${emailInput}!`
    );

    setUsername('');
    setEmailInput('');
    setPassword('');
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        {action !== "Login" && (
          <>
            <div className="input">
              <img src={avatar} alt="avatar" className="input-icon" />
              <input
                ref={usernameRef}
                type="text"
                placeholder="Username"
                className="input-field"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setErrors(p => ({...p, username: ''})); }}
                onKeyDown={(e) => handleKeyDown(e, emailRef)}
              />
            </div>
            {errors.username && <span className="error">{errors.username}</span>}
          </>
        )}

        <div className="input">
          <img src={email} alt="email" className="input-icon" />
          <input
            ref={emailRef}
            type="email"
            placeholder="Email"
            className="input-field"
            value={emailInput}
            onChange={(e) => { setEmailInput(e.target.value); setErrors(p => ({...p, email: ''})); }}
            onKeyDown={(e) => handleKeyDown(e, passwordRef)}
          />
        </div>
        {errors.email && <span className="error">{errors.email}</span>}

        <div className="input">
          <img src={padlock} alt="password" className="input-icon" />
          <input
            ref={passwordRef}
            type="password"
            placeholder="Password"
            className="input-field"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setErrors(p => ({...p, password: ''})); }}
            onKeyDown={(e) => handleKeyDown(e, null)}
          />
        </div>
        {errors.password && <span className="error">{errors.password}</span>}
      </div>

      {action !== "Sign Up" && (
        <div className="forgot-password">
          Forgot Password? <span>Click here</span>
        </div>
      )}

      <button
        ref={submitRef}
        type="button"
        className="submit-btn"
        onClick={handleSubmit}
      >
        {action}
      </button>

      <div className="submitContainer">
        <div className={action === "Login" ? "submit gray" : "submit"} onClick={() => setAction("Sign Up")}>Sign Up</div>
        <div className={action === "Sign Up" ? "submit gray" : "submit"} onClick={() => setAction("Login")}>Login</div>
      </div>
    </div>
  );
};