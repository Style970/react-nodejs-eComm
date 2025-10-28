import React, {useState, useEffect} from 'react';
import {useNavigate, useParams} from 'react-router-dom';

const UpdateProduct = ()=>{
  const [name,setName]=useState('');
  const [price,setPrice]=useState('');
  const [category,setCategory]=useState('');
  const [company,setCompany]=useState('');
  const [error,setError]=useState(false);
  const params= useParams();
  const navigate = useNavigate();
  
  useEffect(()=>{
    getProductDetail();
  },[]);
  
  const getProductDetail= async ()=>{
    let result = await fetch(`http://localhost:4000/product/${params.id}`,{
      headers: {
   //jwt token authorization ye nahin send nahin karoge to kasm nahin hoga
         authorization: `bearer ${JSON.parse(localStorage.getItem('e-commToken'))}`
       }
    });
    result = await result.json();
    setName(result.name);
    setPrice(result.price);
    setCategory(result.category);
    setCompany(result.company);
    
  }
  //update function
  const updateData = async ()=>{

  if(!name || !price || !category || !company){
    alert('all filds are require');
    setError(true);
    return false;
    
  }else{
    let result = await fetch(`http://localhost:4000/product/${params.id}`,{
      method: 'put',
      body: JSON.stringify({name,price,category,company}),
      headers:{'Content-Type':'application/json',
      authorization: `bearer ${JSON.parse(localStorage.getItem('e-commToken'))}`
      },
      
    });
    result = await result.json();
    if(result.acknowledged){
    console.log(result);
     navigate('/');
    }
    
  }
}//end update function

  return(
    <div className="formDiv">
      <h1>Update Product</h1>
      
  <input className="inputBox" type="text" placeholder="Enter product name"
  value={name}
  onChange={(e)=>setName(e.target.value)}
  />
 {error && !name &&<span className='error'>name is required</span>}
 
    <input className="inputBox" type="text" placeholder="Enter price"
  value={price}
  onChange={(e)=>setPrice(e.target.value)}
  />
   {error && !price &&<span className='error'>Price is required</span>}
   
    <input className="inputBox" type="text" placeholder="Enter category"
  value={category}
  onChange={(e)=>setCategory(e.target.value)}
  />
   {error && !category &&<span className='error'>category is required</span>}
   
    <input className="inputBox" type="text" placeholder="Enter company"
  value={company}
  onChange={(e)=>setCompany(e.target.value)}
  />
   {error && !company &&<span className='error'>company is required</span>}
  
   <div>
     <button type="button" onClick={updateData} className="submitbtn">Update Product</button>
   </div>
    </div>
    );
}

export default UpdateProduct;
