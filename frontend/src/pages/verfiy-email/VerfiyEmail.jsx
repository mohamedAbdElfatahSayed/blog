import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux'

import "./verfiy-email.css"
import { useEffect, useId } from "react";
import { verifyEmail } from "../../redux/silces/AuthSilce";
const VerifyEmail = () => {
  const {isEmailVerified}=useSelector(state=>state.auth)
  console.log(isEmailVerified)

  const {userId,token}=useParams()
  const dispatch=useDispatch()
     useEffect(()=>{
    dispatch(verifyEmail(userId,token))
     },[dispatch])
    return (
        <section className="verfiy-email">
          {
            isEmailVerified?<>
            <i className="bi bi-patch-check verfiy-email-icon"></i>
            <h1 className="verfiy-email-title">
              you email has been seccussful verfied
            </h1>
            <Link className="verfiy-email-link" to={`/login`}>
            go to login
            </Link>
            </>
            :<>
             <h1 className="verfiy-email-notfound">
              not found
            </h1>
            </>
          }
        </section>
      );
}
 
export default VerifyEmail;