import { useEffect, useState } from "react";
import PostList from "../../componant/posts/PostList";
// import { posts } from "../../dummyData";
import "./profile.css"
import { toast } from "react-toastify";
import UpdateProfile from "./UpdateProfile";
import { useDispatch, useSelector } from "react-redux";
import {  deleteProfile, getProfilePhoto, getProfileUser } from "../../redux/silces/profileSlice";
import { useNavigate, useParams } from "react-router-dom";
import { getAllPostsOnPageNumber } from "../../redux/silces/postSlice";
import PostItems from "../../componant/posts/PostItems";
import { Oval } from "react-loader-spinner";
import swal from "sweetalert";
import { logoutUser } from "../../redux/silces/AuthSilce";
const ProfilePage = () => {
     const navigate=useNavigate()

    const [file,setFile]=useState(null)
    const [updateProf,setUpdateProf]=useState(false)
    const {id}=useParams()
    const dispatch=useDispatch()
    const {profile,Loading,isProfileDeleted}=useSelector(state=>state.profile)
  
    const {user}=useSelector(state=>state.auth)
    console.log(profile)
    useEffect(()=>{
        dispatch(getProfileUser(id))
        dispatch(getAllPostsOnPageNumber())
        window.scrollTo(0,0)
    },[id])
    useEffect(()=>{
        if(isProfileDeleted){
            navigate("/")
        }
    },[navigate,isProfileDeleted])
    const onSubmitHandler=(e)=>{
        e.preventDefault();
        if(!file)return toast.error("pleas choose photo")
            const formData=new FormData()
        formData.append("image",file)
        dispatch(getProfilePhoto(formData))
    }
    const deleteProfileHandle=()=>{
            swal({
              title: "Are you sure?",
              text: "sure you want to delete Post",
              icon: "warning",
              buttons: true,
              dangerMode: true,
            }).then((isOk) => {
              if (isOk) {
                dispatch(deleteProfile(user?._id));
                dispatch(logoutUser());
        
              }
            });
      }
      if(Loading){
        return (
          <div className="loader-center">
            <Oval
              visible={true}
              height="120"
              width="120"
              color="#4fa94d"
              ariaLabel="oval-loading"
              wrapperStyle={{}}
              wrapperClass=""
            />
          </div>
        );
      }
    return ( 
        <section className="profile">
            <div className="profile-header">
                <div className="profile-header-image-warrper">
                    <img className="profile-header-image" src={file?URL.createObjectURL(file):profile?.profilePhoto?.url} alt="user profile avatar" />
                    {user?._id===profile?._id&&
                                      (  <form onSubmit={onSubmitHandler}>
                        <abbr title="choose photo upload">
                               <label  className="bi bi-camera-fill update-photo-icon" htmlFor="file"></label>
                        </abbr>
                     
                        <input style={{display:"none"}} onChange={(e)=>setFile(e.target.files[0])} type="file" id="file" name="file" />
                        <button type="submit" className="upload-btn">upload</button>
                    </form>)
}
                    <h1 className="profile-username">{profile?.username}</h1>
                    <p className="profile-boi">{profile?.bio}</p>
                    <div className="user-date-joined">
                        <strong>Date joined :</strong>
                        <span>{new Date(profile?.createdAt).toDateString()}</span>
                    </div>
                   {user?._id===profile?._id&&( <button onClick={()=>setUpdateProf(true)} className="update-profile-btn">
                        <i className="bi bi-file-person-fill"></i>
                        update profile
                    </button>)}
                </div>
              
                <div className="profile-posts-list">
                    <h1 className="profile-posts-title">mohamed abd elfatah</h1>
                    {
                        profile?.posts?.map(post=>
                        (<PostItems key={post?._id} post={post}
                        username={profile?.username}
                        userId={profile?._id}
                        profile={profile}
                        />)
                        )
                    }
                </div>
            </div>
          <div className="delete-profile">
          {user?._id===profile?._id&&(      
                  <button onClick={deleteProfileHandle}>delete profile</button>
                  )}
          </div>
                         { updateProf && < UpdateProfile setUpdateProf={setUpdateProf} profile={profile} />}

        </section>
     );
}
 
export default ProfilePage;