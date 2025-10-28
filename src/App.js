import './App.css';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Signup from './components/Signup';
import Login from './components/Login';
import AddProduct from './components/AddProduct';
import ProductList from './components/ProductList';
import PrivateRoute from './components/PrivateRoute';
import UpdateProduct from './components/UpdateProduct';

import {BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Nav/>
       <Routes>
    {/*ye private route hai jo banaya hai jisko private roure banana hai usko iske andar rakh do */}
         <Route element={<PrivateRoute/>}>
         <Route path="/" element={<ProductList/>}/>
         <Route path="/add" element={<AddProduct/>}/>
         <Route path="/update/:id" element={<UpdateProduct/>}/>
         <Route path="/logout" element={<h>Logout page </h>}/>
         <Route path="/profile" element={<h>Profile page </h>}/>
         </Route>{/* end PrivateRoute */}
         
         <Route path="/signup" element={<Signup/>}/>
         <Route path="/login" element={<Login/>}/>
         
       </Routes>
       <Footer/>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
