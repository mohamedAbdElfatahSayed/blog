import { toast } from "react-toastify";
import { request } from "../../utils/requset";
import { profileAction } from "../ApiCalls/profileApiCall";
import { authAction } from "../ApiCalls/AuthCall";


export const getProfileUser = (userId) => async (dispatch) => {
  try {
    const {data} = await request.get(`/api/users/profile/${userId}`);
    dispatch(profileAction.setProfile(data));
  } catch (err) {
    toast.error(err.response.data.message)
  }
};
//set profile photo
// export const getProfilePthoto = (newPthoto) => async (dispatch,getState) => {
//   try {
//     const {data} = await requste.post(`/api/users/profile/profile-photo-upload`,newPthoto,{
//       headers:{
//         Authorization:"Bearer "+getState().auth.user.token
//       }
//     });
//     console.log(data)
//     dispatch(profileAction.setProfilePhoto(data.profilePhoto));
//     dispatch(authAction.setUserPhoto(data.profilePhoto))
//     toast.success(data.message)
//     const user=JSON.parse(localStorage.getItem("userInfo"))
//     console.log(user)
//     user.profilePhoto=data?.profilePhoto
//     console.log(user)
//     localStorage.setItem("userInfo",JSON.stringify(user))
//   } catch (err) {
//     toast.error(err.response.data.message)
//   }
// };
export const getProfilePhoto = (newPhoto) => async (dispatch, getState) => {
  try {
    const { data } = await request.post(
      `/api/users/profile/profile-photo-upload`,
      newPhoto,
      {
        headers: {
          Authorization: `Bearer ${getState().auth.user.token}`,
        },
      }
    );


    dispatch(profileAction.setProfilePhoto(data));
    dispatch(authAction.setUserPhoto(data));
    toast.success(data.message);

    const user = JSON.parse(localStorage.getItem("userInfo"));
    if (user) {
      user.profilePhoto = data;
      localStorage.setItem("userInfo", JSON.stringify(user));
    }
  } catch (err) {
    toast.error(err.response?.data?.message || "حدث خطأ أثناء رفع الصورة");
  }
};

//update profile and username in header
export const setUpdateProfile = (userId,profileData) => async (dispatch, getState) => {
  try {
    const { data } = await request.put(
      `/api/users/profile/${userId}`,
      profileData,
      {
        headers: {
          Authorization: `Bearer ${getState().auth.user.token}`,
        },
      }
    );

    dispatch(profileAction.updateProfile(data));
    dispatch(authAction.setUserUsername(data.username));
    toast.success(data.message);

    const user = JSON.parse(localStorage.getItem("userInfo"));
    if (user) {
      user.username = data?.username;
      localStorage.setItem("userInfo", JSON.stringify(user));
    }
  } catch (err) {
    toast.error(err.response?.data?.message );
  }
};


export const deleteProfile = (userId) => async (dispatch, getState) => {
  try {
        dispatch(profileAction.setLoading());

    const { data } = await request.delete(
      `/api/users/profile/${userId}`,
    
      {
        headers: {
          Authorization: `Bearer ${getState().auth.user.token}`,
        },
      }
    );


    dispatch(profileAction.setIsProfileDeleted());

    toast.success(data.message);
    setTimeout(() => {
      dispatch(profileAction.clearIsProfileDeleted());
    }, 2000);
    const user = JSON.parse(localStorage.getItem("userInfo"));
    if (user) {
      user.username = data?.username;
      localStorage.setItem("userInfo", JSON.stringify(user));
    }
  } catch (err) {
    toast.error(err.response?.data?.message );
  }
};

//get all users
export const getAllUsers = () => async (dispatch,getState) => {
  try {
    const {data} = await request.get("/api/users/profile",
      {
        headers:{
          Authorization:"Bearer "+getState().auth.user.token
        }
      }
    );
    dispatch(profileAction.setusers(data));
  } catch (err) {
    toast.error(err.response?.data?.message)
  }
};


