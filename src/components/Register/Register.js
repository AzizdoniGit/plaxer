import React, { useState } from "react";
import "./register.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faGoogle, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";
const Register = () => {
    const [notice, setNotice] = useState("");

    // The registration server (81.95.232.205:8007) no longer exists,
    // so the form stays on the page and honestly says it is a demo.
    function register(e) {
      e.preventDefault()
      setNotice("This is a demo version: sign-up is turned off for now.")
    }
    return (
    <div className='container-login'>
    <div className="signup">
      <div className="signup-connect">
        <h1 className='h1-title-log'>Create your account</h1>
        <a href="https://www.facebook.com/login" className="btn btn-social btn-facebook"><i className="fawesome"><FontAwesomeIcon className="log-icon" icon={faFacebook} ></FontAwesomeIcon></i>Sign in with Facebook</a>
        <a href="https://twitter.com/login" className="btn btn-social btn-twitter"><i className="fawesome"><FontAwesomeIcon className="log-icon" icon={faTwitter} ></FontAwesomeIcon></i>Sign in with Twitter</a>
        <a href="https://myaccount.google.com/" className="btn btn-social btn-google"><i className="fawesome"><FontAwesomeIcon className="log-icon" icon={faGoogle} ></FontAwesomeIcon></i> Sign in with Google</a>
        <a href="https://www.linkedin.com/login" className="btn btn-social btn-linkedin"><i className="fawesome"><FontAwesomeIcon className="log-icon" icon={faLinkedin} ></FontAwesomeIcon></i> Sign in with Linkedin</a>
      </div>
      <div className="signup-classic">
        <h2 className='h2-title-log'>Or use the classical way</h2>
        <form className="form" onSubmit={register}>
          <fieldset className="username">
            <input type="text" placeholder="username" />              
          </fieldset>
          <fieldset className="email">
            <input type="email" placeholder="email" />
          </fieldset>
          <fieldset className="password">
            <input lang="eng" type="password" placeholder="password" />
          </fieldset>
          <button className='btn log-btn-btn' type="submit">Sign Up</button>
          {notice && <p className="form-notice" role="status">{notice}</p>}
        </form>
      </div>
    </div>
  </div>
  )
};

export default Register