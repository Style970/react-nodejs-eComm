import React, {useState, useEffect} from 'react';
import { Link } from 'react-router-dom';

const ProductList = ()=>{
  const [products,setproducts]=useState([]);
  
  
  useEffect(()=>{
   getProducts();
   
    }, []);
  
  // fetch data 
  const getProducts = async ()=>{
   try{
     let result = await fetch('http://localhost:4000/products',{
       headers: {
         //jwt token authorization
         authorization: `bearer ${JSON.parse(localStorage.getItem('e-commToken'))}`
       }
     });
     
   result = await result.json();
   setproducts(result);
  
   }catch(error){
     console.log('server eeror', error)
     
   }
  }// end fetch data
  
  //delete function
  const deleteData = async (id)=>{
    try {
      let result = await fetch(`http://localhost:4000/product/${id}`,{
      method: 'delete',
      headers: {
   //jwt token authorization ye nahin send nahin karoge to kasm nahin hoga
         authorization: `bearer ${JSON.parse(localStorage.getItem('e-commToken'))}`
       }
    });
    result = await result.json();
    if(result.deletedCount>0){
      console.log(result);
      alert('delet success');
      getProducts();
    }
    
    } catch (err) {
      console.error('Error:', err);
      alert('server error');
    }
  }
  
//search Products
const searchData= async (e)=>{
  const key = e.target.value;
  if(key){
    let result = await fetch(`http://localhost:4000/search-product/${key}`,{
      headers: {
   //jwt token authorization ye nahin send nahin karoge to kasm nahin hoga
         authorization: `bearer ${JSON.parse(localStorage.getItem('e-commToken'))}`
       }
    });
  result = await result.json();
  if(result){
    setproducts(result);
  }
  
  }else{
    getProducts();
  }
  
}

  return(
    <div className="product-list">
      <h1>Products List</h1>
      <input className="searchBox" type="text" placeholder="Search"
      onChange={searchData}
    />
     <ul>
       <li>S. No</li>
        <li>Name</li>
        <li>Category</li>
         <li>Price</li>
          <li>Company</li>
          <li>Action</li>
     </ul>
     {
      products.length>0? products.map((item,index)=>
       <ul key={item._id}>
       <li>{index+1}</li>
        <li>{item.name}</li>
        <li>{item.category}</li>
         <li>$ {item.price}</li>
        <li>{item.company}</li>
        <li><button onClick={()=>deleteData(item._id)}>delete</button>
        <Link to={"/update/"+item._id}>Update</Link>
        </li>
      </ul>
       )
       : <ha>No record faund</ha>
     }
    </div>
    );
}

export default ProductList;
