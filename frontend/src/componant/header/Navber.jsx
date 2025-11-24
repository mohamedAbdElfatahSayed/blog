import { useSelector } from "react-redux";
import "./header.css"
import { Link } from "react-router-dom";
const Navber = ({toggle,setToggle}) => {
  const {user}=useSelector(state=>state.auth)
    return ( 
              <nav style={{clipPath:toggle&& "polygon(0 0, 100% 0, 100% 100%, 0 100%)"}} className="navbar">
        <ul className="nav-links">
          <Link to={`/`} onClick={()=>setToggle(false)} className="nav-link">
            <i className="bi bi-bank2"></i>home
          </Link>
         {user&& <Link to={`/posts/create-post`} onClick={()=>setToggle(false)} className="nav-link">
            <i className="bi bi-clipboard2-plus"></i>create
          </Link>}
          <Link to={`/posts`} onClick={()=>setToggle(false)} className="nav-link">
            <i className="bi bi-file-earmark-post"></i> post{" "}
          </Link>
       {user?.isAdmin&&   <Link to={`/admin-dashboard`} onClick={()=>setToggle(false)} className="nav-link">
            <i className="bi bi-person-check"></i>admindashboard{" "}
          </Link>}
        </ul>
      </nav>

     );
}
 
export default Navber;