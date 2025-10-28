import React, {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';

const Signup = ()=>{
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPass]=useState('');
  const navigate = useNavigate();
  
  useEffect(()=>{
        //ye check karega ki login hai ya nahi agar higa to hom page main navigate kar dega
      const auth = localStorage.getItem('e-commUser');
      if(auth){
        navigate('/');
      }
    });
  
  // sign data 
  const colectData = async ()=>{
   if(!name || !email || !password){
     alert('all filds are require');
   }else{
     let result = await fetch('http://localhost:4000/signup',{
      method:'post',
      body: JSON.stringify({name, email, password}),
      headers:{'Content-Type':'application/json'
      },
      
    });
    
    result = await result.json();
    if(result){
      console.log(result);
      //local storage main save 
      localStorage.setItem('e-commUser',JSON.stringify(result.result));
      
      localStorage.setItem('e-commToken',JSON.stringify(result.auth));
    setName('');
    setEmail('');
    setPass('');
    //dusre page main redirect karega
    navigate('/');
    
    }
   }
    
  }
  
  return(
    <div className="formDiv">
      <h1>Register page</h1>
  <input className="inputBox" type="text" id="name" placeholder="Your name.."
  value={name}
  onChange={(e)=>setName(e.target.value)}
  />

  <input className="inputBox" type="email" id="email" placeholder="Your email.."
  value={email}
  onChange={(e)=>setEmail(e.target.value)}
  />
   
  <input className="inputBox" type="password" id="password" placeholder="Your password.."
  value={password}
  onChange={(e)=>setPass(e.target.value)}
  />
  

   <button type="button" onClick={colectData} className="submitbtn">SignUp</button>
    </div>
    );
}

export default Signup;
