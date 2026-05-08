require('dotenv').config();
const express = require('express');
const {db} = require('./config/db.config')


db();

const app = express();

const port  = process.env.PORT||3300;
app.listen(port, ()=>{
    console.log("server is running")
})