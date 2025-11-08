import express from 'express'
import cors from 'cors'
const app = express()

const myMiddleware = (req,res,next) =>{
    console.log("in middlewre");
    next()
} 

// global middlewares
app.use(myMiddleware) 
app.use(cors())
app.use(express.json())

app.get("/",(req,res)=>{
    console.log("in home route");
    res.send("home route")
})


// as per route middleware
const middlewareForabout = (req,res ,next) =>{
    console.log("middleware for about");
    next()
}

app.get("/about",middlewareForabout, (req,res)=>{
    console.log("in about route");
    res.send("about route")
})

app.listen(3000 , ()=>{
    console.log("server started on 3000");
})
