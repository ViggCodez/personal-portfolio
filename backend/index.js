const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 5000;
app.use(express.json());

app.get('/health',(req,res)=>{
    res.json({status:"it is ok"});
});

app.get('/projects',(req,res)=>{
  fs.readFile('./data/projects.json','utf8',(error,data)=>{
        if (error){
            console.error('error aagya!',error);
            return res.status(500).send("Serverr error")
        }
        else{
        const projects = JSON.parse(data);
        res.json(projects);
    }
});
});


app.listen(PORT,()=>{
    console.log(`Server is listening on port ${PORT}`);
});

