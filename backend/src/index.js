import app from "./app.js";

const Port=process.env.PORT||8000
app.listen(Port,()=>{
    console.log(`Server is running on Port: ${Port}`)
})