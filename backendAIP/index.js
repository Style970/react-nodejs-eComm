const express = require('express');
const cors = require('cors');

require('./db/config');
const Users = require('./db/Users');
const Product = require('./db/Product');
const Jwt = require('jsonwebtoken');
const app = express();
const jwtkey = 'Alisba';

app.use(express.json());
app.use(cors());

//signup
app.post("/signup", async (req, resp) => {
  let user = new Users(req.body);
  let result = await user.save();
  //ye password ko remove karke result show karega
  result = result.toObject();
  delete result.password
    Jwt.sign({result},jwtkey,{expiresIn:'1h'},(err,token)=>{
      if(err){
        resp.send({result: 'no access token'});
      }else{
        resp.send({result,auth: token});
        console.log({result,auth: token});
      }
    })
});

//login
app.post("/login", async (req, resp) => {
    if(req.body.email && req.body.password){
    let user = await Users.findOne(req.body).select('-password');//ye password ko remove karke show karega
  if(user){
    Jwt.sign({user},jwtkey,{expiresIn:'1h'},(err,token)=>{
      if(err){
        resp.send({result: 'no access token'});
      }else{
        resp.send({user,auth: token});
      }
    });
    
  }else{
    resp.send({result: 'no record'});
  }
  
 }else{
   resp.send({result: 'all fild req'});
 }

});

//add products
app.post("/add-product", verifyToken, async (req, resp) => {
    let data = new Product(req.body);
    const result = await data.save();
    resp.send(result);
});

// list product
app.get("/products",verifyToken, async (req, resp) => {
    const data = await Product.find();
    if(data.length>0){
      resp.send(data);
    }else{
      resp.send({result:'no product faund'});
    }
    
});

//delet product
app.delete("/product/:id", verifyToken, async (req, resp) => {
    let data = await Product.deleteOne({_id:req.params.id});
    if(data){
      resp.send(data);
    }else{
      resp.send({result:'no record'});
    }
    
});

//select one Product
app.get("/product/:id", verifyToken, async (req, resp) => {
    let data = await Product.findOne({_id:req.params.id});
    if(data){
      resp.send(data);
    }else{
      resp.send({result:'no record'});
    }
    
});

//product update
app.put("/product/:id", verifyToken, async (req, resp) => {
    let data = await Product.updateOne(
        {_id:req.params.id},
        {$set: req.body}
    );
    if(data){
      resp.send(data);
    }else{
      resp.send({result:'not update'});
    }
    
});

//search Product
app.get("/search-product/:key", verifyToken, async (req, resp) => {
    let data = await Product.find(
      {
        "$or":[
          //ek fild lagaoge to single fild main kaam karega
          {"name":{$regex:req.params.key}},
          {"price":{$regex:req.params.key}}
          ]
      }
      );
    if(data){
      resp.send(data);
    }else{
      resp.send({result:'No record'});
    }
    
});

// jwt verify function
//ye ek middileware function hai
function verifyToken(req, res, next){
  let token = req.headers['authorization'];
  if(token){
    token= token.split(' ')[1];
    Jwt.verify(token,jwtkey,(err,valid)=>{
      if(err){
        res.status(401).send({result:'Plese valid token '});
      }else{
        next();
      }
    })
  }else{
    res.status(403).send({result:'Plese add token headers'});
  }
}

app.listen(4000);