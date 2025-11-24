import { useState } from "react";
import "./header.css"
import Navber from "./Navber";
import { Link } from "react-router-dom";
import HeaderRight from "./HeaderRight";
const Header = () => {
            const [toggle,setToggle]=useState(false)

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-logo">
          <Link style={{textDecoration:"none",color:"white"}} to={`/`}><strong>BLOG</strong>
          </Link>
          <i className="bi bi-pencil"></i>
        </div>
        <div onClick={()=>setToggle(prev=>!prev)} className="header-menu">
          {toggle?<i style={{color:"red"}}  className="bi bi-x-square"></i>:<i className="bi bi-list"></i>}
        </div>
      </div>
       <Navber toggle={toggle} setToggle={setToggle} />
    <HeaderRight/>
    </header>
  );
};

export default Header;
