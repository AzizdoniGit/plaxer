import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./login.scss";
import { DEMO_ADMIN, signIn } from "../../auth";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState(
    location.state && location.state.needAdmin ? "Sign in to open the admin panel." : ""
  );

  // The old login server (81.95.232.205:8007) no longer exists.
  // Now the form signs in the demo admin — see src/auth.js.
  function login(e) {
    e.preventDefault();
    if (signIn(username, password)) {
      navigate("/admin");
    } else {
      setNotice(`Wrong login or password. Demo access: ${DEMO_ADMIN.username} / ${DEMO_ADMIN.password}`);
    }
  }

  return (
    <div className='container-login'>
      <div className="signup">
        <div className="signup-connect bg-connect">

        </div>
        <div className="signup-classic">
          <h2 className='h2-title-log h2-main-title'>we are glad to meet you !!</h2>
          <p className="demo-hint">
            Demo admin: <b>{DEMO_ADMIN.username}</b> / <b>{DEMO_ADMIN.password}</b>
          </p>
          <form className="form" onSubmit={login}>
            <fieldset className="username">
              <input
                type="text"
                placeholder="username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </fieldset>
            <fieldset className="password">
              <input
                lang="eng"
                type="password"
                placeholder="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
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
