import React, { useState } from "react";
import "./login.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faGoogle, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";

const Login = () => {
  const [notice, setNotice] = useState("");

  // The login server (81.95.232.205:8007) no longer exists, so this is a demo form.
  function login(e) {
    e.preventDefault();
    setNotice("This is a demo version: sign-in is turned off for now.");
  }
  return (
    <div className='container-login'>
      <div className="signup">
        <div className="signup-connect bg-connect">

        </div>
        <div className="signup-classic">
          <h2 className='h2-title-log h2-main-title'>we are glad to meet you !!</h2>
          <form className="form" onSubmit={login}>
            <fieldset className="username">
              <input type="text" placeholder="username" />
            </fieldset>
            <fieldset className="password">
              <input lang="eng" type="password" placeholder="password" />
            </fieldset>
            <button type="submit" className="btn log-btn-btn">Sign In</button>
            {notice && <p className="form-notice" role="status">{notice}</p>}
          </form>
        </div>
      </div>
    </div>
  )
};

export default Login;
