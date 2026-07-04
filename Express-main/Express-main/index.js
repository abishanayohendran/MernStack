const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/',(req,res)=>{
    res.send("Hello");
});

app.get('/hello',(req,res)=>{
    res.send("How are you?");
});

app.post('/',(req,res)=>{
    res.json({
        message:"Post request received",
        name:"Kavisha Pavan",
    });
});

const users = [
    {id:1,firstName:"John", lastName:"Doe"},
    {id:2,firstName:"Jane",lastName:"Chirst"},
];

app.get("/users", (req,res)=>{
    res.json(users);
});

//Handle users routes
app.post('/users',(req,res)=>{
    const {firstName,lastName} = req.body;
    users.push({id:users.length + 1, firstName, lastName});
    res.json({message: "user created"})
});

app.get("/users/:userId", (req,res) => {
    const{userId} = req.params;
    const user = users.find((user)=> user.id === parseInt(userId));
    res.json(user);
});


app.get("/users-search",(req,res)=>{
    const {name} = req.query;
    console.log(name,req.query);
});

let products = [
    {id:1,name:"Laptop",price:1500},
    {id:2,name:"Phone",price:500},
];

app.get('/products',(req,res)=>{
    res.json(products);
});

app.post('/products',(req,res)=>{
    const {name,price} = req.body;
    products.push({id:products.length + 1, name,price});
    res.json({message: "item is added"})
})

app.get("/products/:productId", (req,res) => {
    const{productId} = req.params;
    const product = products.find((product)=> product.id === parseInt(productId));
    res.json(product);
});

app.get("/products-search",(req,res)=>{
    const {item} = req.query;
    console.log(item,req.query);
});




app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});