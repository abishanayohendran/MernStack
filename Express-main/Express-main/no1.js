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
    console.log("First Name",firstName);
    console.log(req.body);
    res.json({message: "user created"})
});

app.get("/users/:userId",(req,res)=>{
    const {userId} = req.params;
    console.log("user ID", userId);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});