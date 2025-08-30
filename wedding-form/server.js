const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');

const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host:'localhost',   // FIXED
    user:'root',
    password:'1Codex2Shital',
    database:'eventdb'  // make sure this matches your MySQL DB
});

db.connect(err=>{
    if(err){
        console.error('DB connection error:',err);
        return;
    }
    console.log('Connected to MySQL database');
});

app.post('/submit-form',(req,res)=>{
    const {
        first_name,
        last_name,
        partner_first_name,
        partner_last_name,
        email,
        phone,
        event_type,
        event_date,
        location,
        budget,
        how_found,
        help_message
    }= req.body;

    const sql = `
        INSERT INTO contacts 
        (first_name, last_name, partner_first_name, partner_last_name, email, phone, event_type, event_date, location, budget, how_found, help_message)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        first_name, last_name, partner_first_name, partner_last_name,
        email, phone, event_type, event_date, location, budget, how_found, help_message
    ];

    db.query(sql,values,(err,result)=>{
        if(err){
            console.error("Query Error: ", err.sqlMessage);
            return res.status(500).send(err.sqlMessage);
        }
        res.send('Form submitted successfully!');
    });
});


app.post("/login",(req,res)=>{
      const { email, password } = req.body;
      const sql ="SELECT * FROM users WHERE email=?";
      db.query(sql,[email],(err,result)=>{
        if(err)return res.json({success: false, message:"DB error"});
        if (result.length===0) {
            return res.json({success: false,message:"Userr not found sign up first"});
        }
        if (result[0].password!==password) {
            return res.json({success:false,message:"wrong Password"});
        }

        return res.json({success:true,message:"Login successfull!"})

      })

})


app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);
});
