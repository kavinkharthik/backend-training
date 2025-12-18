const express = require('express');
const app = express();
const port = 3000;
const router = express.Router();

function auth(req,res,next){
    const a = true;
    if(a){
        console.log("Authentication successful");
        next();
    } else {
        res.status(401).send("Authentication failed");
    }       
}