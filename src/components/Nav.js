import React from 'react';

import { Link, useNavigate} from 'react-router-dom';
import logo from '../assets/logo.png';

const Nav = ()=>{
  const navigate=useNavigate();
  const auth = localStorage.getItem('e-commUser');
  //ye local storage ko clear karke signup pe le jaega
  const logout=()=>{
    localStorage.clear();
    navigate('/login');
  }
  
 return(
   <div style={{
     backgroundColor: 'pink',
   }}>
    <img 
    alt="logo"
    src={logo}
    className="hedLogo"
    />
    { auth?
     <ul className="nav-ul">
        <li><Link to="/">Products</Link></li>
       <li><Link to="/add">Add product</Link></li>
       <li> </li>
       <li><Link to="/profile">Profile</Link></li>
       <li><Link onClick={logout} to="/login">Logout ({JSON.parse(auth).name})</Link>
       </li>
        </ul>
        : //else
       <ul className="nav-ul nav-right">
       <li><Link to="/signup">SignUp</Link>
       </li>
       <li> <Link to="/login">Login</Link>
       </li>
       </ul>
       }
    
   </div>
   );
}
export default Nav;
