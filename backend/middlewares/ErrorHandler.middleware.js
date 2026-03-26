const errorHandler = async (err , req , res ,next)=>{

    let message = err.message
    let errorStatus = err.status
    let errorName = err.name

    res.status(errorStatus).json({success:false , message:message , status:errorStatus, name:errorName})
}

module.exports = {
    errorHandler
}