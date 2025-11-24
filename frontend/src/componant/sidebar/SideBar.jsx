import { Link } from "react-router-dom";
import "./sidebar.css"
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getAllCategories } from "../../redux/silces/categorySlice";
const SideBar = () => {
  const {categories}=useSelector(state=>state.category)
  const dispatch=useDispatch()
    useEffect(()=>{
    dispatch(getAllCategories())
  },[dispatch])

    return ( 
        <div className="home-side-bar">
            <div className="side-bar-title">
                categories
            </div>
            <ul className="side-bar-links">
              {categories?.map(category=>
                  <Link  className="side-bar-link" to={`/posts/categories/${category.title}`} key={category._id}>
                    {category?.title}
                </Link>
              )}
            </ul>
        </div>
     );
}
 
export default SideBar;