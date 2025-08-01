require("module-alias/register")
const express=require("express")
const cors=require("cors")
const connectDB=require("@config/Database")
const {HOST,PORT}=require("@config/index")
const ResponseHandlerMiddleware=require("@middlewares/ResposeHandler")
const ErrorHandlerMiddleware=require("@middlewares/ErrorHandler")
const UserRoutes=require("@routes/userRoutes")


const app=express()
connectDB()

app.use(cors())
app.use(express.json());
app.use(ResponseHandlerMiddleware)

app.use("/user",UserRoutes)

app.listen("/",(req,res)=>{
    console.log(`server is listening at. the port ${PORT} on ${HOST}`)
})
app.use(ErrorHandlerMiddleware)





