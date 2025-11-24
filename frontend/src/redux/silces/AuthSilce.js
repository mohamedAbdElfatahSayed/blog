import { toast } from "react-toastify";
import { request } from "../../utils/requset";
import { authAction } from "../ApiCalls/AuthCall"

// export function loginUser(user){
//     console.log(user)
//     return async(dispatch,getState)=>{
//         try {
//             // const response=await fetch("http://localhost:8000/api/auth/login",{
//             //     method:"POST",

//             //     body:JSON.stringify(user),
//             //     headers:{
//             //         "Content-Type": "application/json"
//             //     }
//             // })
//             const res=await request.post("/api/auth/login",user)
//             // const data=await response.json()
//                dispatch({ type: "LOGIN_SUCCESS", payload: res.data });
//             localStorage.setItem("userInfo",JSON.stringify(res.data))

//         } catch (error) {
//             toast.error(error)
//         }
//     }
// }


// export const loginUser = async (dispatch, userData) => {
//   try {
//     const res = await axios.post("http://localhost:8000/api/auth/login", userData);
//     dispatch({ type: "LOGIN_SUCCESS", payload: res.data });
//   } catch (err) {
//     dispatch({ type: "LOGIN_FAILURE" });
//   }
// };


export const loginUser = (userData) => async (dispatch) => {
  try {
    const res = await request.post("/api/auth/login", userData);
    dispatch(authAction.login(res.data));
    localStorage.setItem("userInfo",JSON.stringify(res.data))
    toast.success("login success")
  } catch (err) {
    toast.error(err?.response?.data?.message)
  }
};
export const logoutUser=()=>async(dispatch)=>{
    dispatch(authAction.logout)
    localStorage.removeItem("userInfo")
}

//register
export const registerUser = (userData) => async (dispatch) => {
  try {
    const {data} = await request.post("/api/auth/register", userData);
    dispatch(authAction.register(data.message));
    toast.success("register success")
  } catch (err) {
    toast.error(err?.response?.data?.message)
  }
};
//verify email
//register
export const verifyEmail = (userId,token) => async (dispatch) => {
  try {
     await request.get(`/api/auth/${userId}/verify/${token}`);
    dispatch(authAction.setEmailVerified());
    toast.success("verified email success")
  } catch (err) {
    console.log(err)
    toast.error(err.response.data.message)
  }
};

