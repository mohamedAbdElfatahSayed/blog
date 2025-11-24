import { toast } from "react-toastify";
import { request } from "../../utils/requset";
import {  passwordAction } from "../ApiCalls/passwordApiCall";
 

//send reset password
export const forgetPassword = (email) => async (dispatch) => {
  try {
    const {data} = await request.post("/api/password/reset-password-link", {email});
    toast.success(data.message)
    
  } catch (err) {
    toast.error(err?.response?.data?.message)
  }
};


//get reset password
export const getResetPassword = (userId,token) => async (dispatch) => {
  try {
    const {data} = await request.get(`/api/password/reset-password/${userId}/${token}`  );
    toast.success(data.message)
    
  } catch (err) {
    console.log("getResetPassword",err)
    dispatch(passwordAction.setError())
  }
};

// reset password
export const resetPassword = (newPassword,user) => async (dispatch) => {
  try {
    const {data} = await request.post(`/api/password/reset-password/${user.userId}/${user.token}`,{
        password:newPassword
    });
    console.log(data)
    toast.success(data.message)
    
  } catch (err) {
    console.log("resetPassword",err)
    toast.error(err?.response?.data?.message)
  }
};