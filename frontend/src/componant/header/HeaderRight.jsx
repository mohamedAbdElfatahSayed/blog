import { Link, useNavigate } from "react-router-dom";
import "./header.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { logoutUser } from "../../redux/silces/AuthSilce";
const HeaderRight = () => {
  const [dropdwon, setDropdwon] = useState(false);
  const { user } = useSelector((state) => state.auth);

  useEffect(()=>{
    
  },[user])
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const logoutHandler = async() => {
    await dispatch(logoutUser());
    setDropdwon(false);
    navigate(0)
  };
  return (
    <div className="header-right">
      {user ? (
       <>
        <div className="user">
          <img
            className="user-image"
            src={`${user?.profilePhoto?.url}`}
            alt="nnnnnn"
          />
          <div
            className="user-username"
            onClick={() => setDropdwon((prev) => !prev)}
          >
            {user?.username}
          </div>
          {dropdwon && (
            <div className="dropdwon">
              <Link
                to={`/profile/${user?._id}`}
                className="user-btn"
                onClick={() => setDropdwon(false)}
              >
                Profile
              </Link>
              <button onClick={logoutHandler} className="user-btn">
                logout
              </button>
            </div>
          ) }
        </div>
       </>
      ) : (
        <>
          <div className="header-right-link">
            <Link to={`/login`}>
              <i className="bi bi-box-arrow-in-right"></i>
              <span>login</span>
            </Link>
          </div>
          <div className="header-right-link">
            <Link to={`/register`}>
              <i className="bi bi-person-plus"></i>
              <span>register</span>
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default HeaderRight;
