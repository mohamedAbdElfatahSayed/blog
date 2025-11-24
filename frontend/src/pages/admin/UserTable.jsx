import { Link } from "react-router-dom";
import "./users-table.css"
import AdminSidebar from "./AdminSidebar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { deleteProfile, getAllUsers } from "../../redux/silces/profileSlice";

const UsersTable = () => {
    const {profiles}=useSelector(state=>state.profile)
  
      const dispatch=useDispatch()
      useEffect(()=>{
        dispatch(getAllUsers())
      },[dispatch])
    
    return ( 
        <section className="table-container">
            <AdminSidebar/>
          <div className="table-wrapper">
            <h2 className="table-title">
              users table
            </h2>
            <table className="table">
             <thead>
                <tr>
                    <th>Authorities</th>
                    <th>user</th>
                    <th>email</th>
                    <th>actions</th>
                </tr>
             </thead>
             <tbody>
              {
                profiles?.map((profile,index)=>(
                      <tr key={profile?._id}>
                    <td>
                        {profile.isAdmin?"admin":"user"} 
                    </td>
                    <td>
                        <div className="table-user">
                            <img className="table-user-image" src={profile?profile?.profilePhoto?.url:`/images/user-avatar.png`} alt="user-avatar" />
                            <span className="table-username">{profile?.username}</span>
                        </div>
                    </td>
                    <td>
                       {profile?.email}
                    </td>
                    <td>
                        <div className="table-actions">
                            <button >
                                <Link to={`/profile/${profile?._id}`}>
                                 view profile
                                </Link>
                            </button>
                            <button onClick={()=>dispatch(deleteProfile(profile?._id))}>
                                delete user
                            </button>
                        </div>
                    </td>

                </tr>
                ))
              }

             </tbody>
            </table>
          </div>
        </section>
     );
}
 
export default UsersTable;