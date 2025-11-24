import React, { useState } from "react";
import "./register.css"; // سنضيف هذا الملف بعد قليل
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { loginUser } from "../../redux/silces/AuthSilce";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch=useDispatch()
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return toast.error("Email is required");

    if (!password) return toast.error("Password is required");
    else if (password.length < 6)
      return toast.error("Password must be at least 6 characters");
    // if (UonfirmPassword !== Uassword)
    //   return toast.error("Passwords do not match");
    dispatch(loginUser({email,password}))
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2 className="form-title">login user </h2>
        <div className="form-group">
          <label>Email</label>
          <input
            className="form-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className="form-input"
          />
        </div>

        <button className="form-group-btn" type="submit">
          Login
        </button>
      </form>
      <div className="form-footer">
        you do not have an account
        <Link to={`/register`}>Register</Link>
      </div> <div className="form-footer">
        did you forgot password
        <Link to={`/forgot-password`}>Forgot Password</Link>
      </div>
    </div>
  );
};

export default LoginPage;
