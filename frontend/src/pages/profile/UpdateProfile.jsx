import { useState } from "react";
import "./update-profile.css"
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setUpdateProfile } from "../../redux/silces/profileSlice";

const UpdateProfile = ({setUpdateProf,profile}) => {
    const dispatch=useDispatch()
    console.log(profile)
    const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bio);
//   const [admin, setAdmin] = useState(profile.isAdmin);

  const [password, setPassword] = useState("");
    const formSubmitHandle=(e)=>{
        e.preventDefault()
        if(username.trim()==="")return toast.error("username is required")
        if(bio.trim()==="")return toast.error("bio is required")
          const updatUser={username,bio}
           if(password.trim()!==""){
            updatUser.password=password;
        }
        dispatch(setUpdateProfile(profile?._id,updatUser))
        setUpdateProf(false)
    }
    return ( 
        <section className="update-profile">
         <form onSubmit={formSubmitHandle} className="update-profile-form">
            <abbr title="close">
                <i onClick={()=>setUpdateProf(false)} className="bi bi-x-circle-fill update-profile-close"></i>
            </abbr>
            <h1 className="update-profile-title">update profile</h1>
            <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="eter youer name" type="text" className="update-profile-input" />
            <input value={bio} onChange={(e)=>setBio(e.target.value)} type="text" placeholder="enter bio" className="update-profile-input" />
            <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="password" type="password" className="update-profile-input" />
            <button className="update-profile-btn" type="submit">update profile</button>
         </form>
        </section>
     );
}
 
export default UpdateProfile;