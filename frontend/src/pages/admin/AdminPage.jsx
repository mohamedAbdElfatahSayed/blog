import "./admin.css"
import AdminMain from "./AdminMain";
import AdminSidebar from "./AdminSidebar";
const AdminPage = () => {
    return ( 
       <section className="admin-dashboard">
         <AdminSidebar/>
         <AdminMain/>
       </section>
     );
}
 
export default AdminPage;