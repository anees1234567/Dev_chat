const { sendRequest,CancelRequest, showAllRequest, AcceptRequest } = require("@services/ActivityService")
const {activityValidator}=require("@utility/validators")

async function sendConnectionRequestController(req, res, next) {

    try {
        activityValidator(req.body)
        const result = await sendRequest(req.body)
        if (result) {
            res.success(200, null, "request send successfully")
        }

    } catch (error) {
        next(error)
    }
}

async function CancelRequestController(req,res,next){
    try {
        const body=req.body
        activityValidator(body)
        const result = await CancelRequest(body)
        res.success(200,result,"request cancelled")
    } catch (error) {
        next(error)
    }
}
async function showAllRequestController(req,res,next){
    try {
        const body=req.body
        activityValidator(body)
         const result = await showAllRequest(body)
         res.success(200,result,"details fetched succesfully")
    } catch (error) {
        next(error)
    }
}
async function acceptRequestController(req,res,next){
    try {
        const body=req.body
        activityValidator(body)
        const result = await AcceptRequest(body)
        res.success(200,result,"Request accepted succesfully")
    } catch (error) {
        next(error)
    }
}

module.exports = {sendConnectionRequestController ,CancelRequestController,showAllRequestController,acceptRequestController}