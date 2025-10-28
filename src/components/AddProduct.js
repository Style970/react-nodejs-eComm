import React, {useState, useEffect} from 'react';

const AddProduct = ()=>{
  const [name,setName]=useState('');
  const [price,setPrice]=useState('');
  const [category,setCategory]=useState('');
  const [company,setCompany]=useState('');
  const [error,setError]=useState(false);
  
  const addData = async ()=>{
  if(!name || !price || !category || !company){
    alert('all filds are require');
    setError(true);
    return false;
    
  }else{
    const userId = JSON.parse(localStorage.getItem('e-commUser'))._id;
    
    
    let result = await fetch('http://localhost:4000/add-product',{
      method:'post',
      body: JSON.stringify({name, price, category, userId, company}),
      headers:{'Content-Type':'application/json'
      },
      
    });
    result = await result.json();
    if(result){
      alert('Record Add Success');
    }
  }
}
  return(
    <div className="formDiv">
      <h1>Add Product</h1>
      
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
     <button type="button" onClick={addData} className="submitbtn">Add Product</button>
   </div>
    </div>
    );
}

export default AddProduct;
