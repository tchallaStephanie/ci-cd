import express from "express";
const server=express()
const PORT=3000;

server.get('/',(req,res)=>{
    res.end("CI-CD port")
})

server.listen(PORT, ()=>{
    console.log(`Serveur Foot démaré sur le PORT ${PORT}...\nlocalhost:${PORT}/`);  

});