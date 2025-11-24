import React, { useState } from "react";
import "./register.css"; // سنضيف هذا الملف بعد قليل
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { forgetPassword } from "../../redux/silces/passwordSlice";

const ForgotPassword = () => {
    const dispatch=useDispatch()

  const [email, setEmail] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return toast.error("Email is required");
     dispatch(forgetPassword(email))
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Forgot Password </h2>
        <div className="form-group">
          <label>Email</label>
          <input
            className="form-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>


        <button className="form-group-btn" type="submit">
            Submit
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
