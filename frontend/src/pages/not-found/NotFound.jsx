import { Link } from "react-router-dom";
import './not-found.css'
const NotFound = () => {
  return (
    <div className="not-found">
      <div className="not-found-title">404</div>
      <h1 className="not-found-text">not found page</h1>
      <Link className="not-found-link" to={`/`}>go to home page</Link>
    </div>
  );
};

export default NotFound;
