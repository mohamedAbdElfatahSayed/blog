import React, { useState } from "react";
import "./register.css"; // سنضيف هذا الملف بعد قليل
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../redux/silces/AuthSilce";
import swal from "sweetalert";
const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch=useDispatch()
  const {registerMessage}=useSelector(state=>state.auth)
  const navigate=useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return toast.error("Username is required");
    if (!email.trim()) return toast.error("Email is required");

    if (!password) return toast.error("Password is required");
    else if (password.length < 6)
      return toast.error("Password must be at least 6 characters");
    // if (UonfirmPassword !== Uassword)
    //   return toast.error("Passwords do not match");
    dispatch(registerUser({username,email,password}))
  };

  if(registerMessage){
    swal({
      title:registerMessage,
      icon:"success"
    }).then(isOk=>{
      if(isOk){
        toast.success("is Ok")
      }
    })
  }
  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Create new user </h2>

        <div className="form-group">
          <label>Username</label>
          <input
            className="form-input"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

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
          Register
        </button>
      </form>
      <div className="form-footer">
        already have an account
        <Link to={`/login`}>Login</Link>
      </div>
    </div>
  );
};

export default RegisterPage;
