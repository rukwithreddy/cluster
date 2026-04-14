const cluster = require("node:cluster");
const os = require("os");

const totalCPUs = os.cpus().length;

if (cluster.isPrimary) {
    console.log(`Primary ${process.pid} is running`);

    for (let i=0;i<totalCPUs;i++) {
        cluster.fork();
    }
}
else {
    const express = require("express");
    const app = express();

    app.get("/",(req,res)=>{
        return res.json({message:`Hello from Express server ${process.pid} total cpus : ${totalCPUs}`});
    });

    const PORT = 8000;
    app.listen(PORT,()=>console.log(`Server started at port:${PORT} process id : ${process.pid}`));
}










