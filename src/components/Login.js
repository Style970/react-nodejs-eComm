import React, {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';

const Login = ()=>{
  const navigate = useNavigate();
  const [email,setEmail]=useState('');
  const [password,setPass]=useState('');
  
  useEffect(()=>{
    //ye check karega ki login hai ya nahi agar higa to hom page main navigate kar dega
      const auth = localStorage.getItem('e-commUser');
      if(auth){
        navigate('/');
      }
    },[]);
  
  //login function
  const colectData = async ()=>{
   
   if(!email || !password){
     alert('all filds are require');
   }else{
     let result = await fetch('http://localhost:4000/login',{
      method:'post',
      body: JSON.stringify({email, password}),
      headers:{'Content-Type':'application/json'
      },
      
    });
    result = await result.json();
    if(result.auth){
      //local storage main save 
      localStorage.setItem('e-commUser',JSON.stringify(result.user));
      
      localStorage.setItem('e-commToken',JSON.stringify(result.auth));
    setEmail('');
    setPass('');
    //dusre page main redirect karega
    navigate('/');
    console.log(result);
    }else{
      alert('user not match');
    }
   }
    
  } // end login function
  
  return(
    <div className="formDiv">
      <h1>Login page</h1>

  <input className="inputBox" type="email" id="email" placeholder="Your email.."
  value={email}
  onChange={(e)=>setEmail(e.target.value)}
  />
   
  <input className="inputBox" type="password" id="password" placeholder="Your password.."
  value={password}
  onChange={(e)=>setPass(e.target.value)}
  />
  

   <button type="button" onClick={colectData} className="submitbtn">Login</button>
    </div>
    );
}

export default Login;
