import { Link } from "react-router-dom";
import "./users-table.css"
import AdminSidebar from "./AdminSidebar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { deleteCategory, getAllCategories } from "../../redux/silces/categorySlice";

const CategoriesTable = () => {
    const {categories}=useSelector(state=>state.category)
      const dispatch=useDispatch()
      useEffect(()=>{
        dispatch(getAllCategories())
      },[dispatch])
       
    return ( 
        <section className="table-container">
            <AdminSidebar/>
          <div className="table-wrapper">
            <h2 className="table-title">
              Categories table
            </h2>
            <table className="table">
             <thead>
                <tr>
                    <th>count</th>
                    <th>title</th>
                    <th>actions</th>
                </tr>
             </thead>
             <tbody>
                    {categories?.map((category,index)=>(
                <tr key={category?._id} className="cat-tabe-content">
                                            <td>
                     category @@ {index+1} 
                    </td>
                   
                    <td>
                        {category?.title}
                    </td>
                    <td>
                        <div className="table-actions">
                          
                            <button onClick={()=>dispatch(deleteCategory(category?._id))}>
                                delete category
                            </button>
                        </div>
                    </td>

                </tr>
                    ))}
             </tbody>
            </table>
          </div>
        </section>
     );
}
 
export default CategoriesTable;