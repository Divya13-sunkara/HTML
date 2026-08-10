const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "DIVYA13",
    database: "portfolio"
});

db.connect((err)=>{
    if(err){
        console.log(err);
    }else{
        console.log("Database Connected");
    }
});

app.post("/contact",(req,res)=>{

    const {name,email,subject,message}=req.body;

    const sql="INSERT INTO contact(name,email,subject,message) VALUES(?,?,?,?)";

    db.query(sql,[name,email,subject,message],(err,result)=>{

        if(err){
            return res.status(500).json({
                success:false
            });
        }

        res.json({
            success:true,
            message:"Message Sent Successfully"
        });

    });

});

app.listen(3000,()=>{
    console.log("Server Running on http://localhost:3000");
});