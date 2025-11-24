import React, { useEffect, useState } from "react";
import "./register.css"; // سنضيف هذا الملف بعد قليل
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getResetPassword, resetPassword } from "../../redux/silces/passwordSlice";

const ResetPassword = () => {
  const dispatch=useDispatch()
  const {isError}=useSelector(state=>state.password)
  const [password, setPassword] = useState("");
  const p=useParams()
  console.log(p)
  const {userId,token}=useParams()
  useEffect(()=>{
    dispatch(getResetPassword(userId,token))
  },[userId,token])

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password) return toast.error("Password is required");
    // if (UonfirmPassword !== Uassword)
    //   return toast.error("Passwords do not match");
    dispatch(resetPassword(password,{userId,token}))
  };

  return (
    <div className="register-container">
      {isError?<h1>not found</h1>:
      <>
      <form className="register-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Reset Password </h2>
     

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
          reset 
        </button>
      </form>
      </>
      }
   
    </div>
  );
};

export default ResetPassword;
