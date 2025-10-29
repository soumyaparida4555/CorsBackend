const express=require('express');
const fs=require('fs');
const path = require('path');
const cors=require('cors');


const app=express();

app.use(cors());
app.get('/',(req,res)=>{
  const file= JSON.parse(fs.readFileSync(path.join(__dirname,'student.json'),'utf-8'));
    

     return res.json(file);
})





app.listen(8000,()=>{
    console.log("http://localhost:8000");
})