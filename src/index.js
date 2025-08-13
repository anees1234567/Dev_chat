
require("module-alias/register")
const express=require("express")
const http = require("http")
const cors=require("cors")
const connectDB=require("@config/Database")
const {ConnectRedis}=require("@config/Redis")
const {HOST,PORT}=require("@config/index")
const ResponseHandlerMiddleware=require("@middlewares/ResposeHandler")
const ErrorHandlerMiddleware=require("@middlewares/ErrorHandler")
const authorisationMiddleware=require("@middlewares/Authorisation")
const UserRoutes=require("@routes/userRoutes")
const ActivityRoute=require("@routes/ActivityRoutes")
const PaymentRoutes =require("@routes/PaymentRoutes")
const { NotFoundError } = require("@/utility/errors");
const cookieparser=require("cookie-parser")
const {initSocket }=require("@socket/index")



const app=express()
connectDB()
ConnectRedis()

app.use(cors())
app.use(express.json());
app.use(ResponseHandlerMiddleware)
app.use(cookieparser())
app.use(authorisationMiddleware)
// Route handler middlewares
app.use("/user",UserRoutes)
app.use("/activity",ActivityRoute)
app.use("/payment",PaymentRoutes)

app.use((req,res,next)=>{
    const error=new NotFoundError("No valid routes present")
    next(error)
})


app.use(ErrorHandlerMiddleware)
const server = http.createServer(app)
initSocket(server)
server.listen(PORT,()=>{
    console.log(`server is listening at. the port ${PORT} on ${HOST}`)
})




