const http= require('http');
const express=require('express');

const requestHandler= require ('/.user');

const app=express();

app.use((req,res,next)=>{
    console.log("Came in first middleware",req.url,req.method);
    next();
});
app.use((req,res,next)=>{
    console.log("Came in second  middleware",req.url,req.method);
});

const server=http.createServer(app);

server.listen(3001,()=>{
    console.log(`Server running on address http://localhost:3001`);

});