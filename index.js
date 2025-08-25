const express =require ("express")
const app= express()
const port =5000;


app.use(express.json())

app.get("/",(res,req)=>{
    res.send("running");
})


app.listen(port ,()=>{
    console.log("server started");
    console.log("server started");
    
});