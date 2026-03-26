require("dotenv").config()
const jwt = require("jsonwebtoken")

const generateAccessToken = (id) => {

    if (!id) {
        return {
            done:false,
            data:null,
            error:"id is required"
        }
    }
    
const payload = {id}
    const token = jwt.sign(payload , process.env.JWT_SECRET , {expiresIn:"6h"})
   return {
            done:true,
            data:token,
            error:null
        }

}

const checkToken = (token)=>{

try {
    
    const decoded = jwt.verify(token,process.env.JWT_SECRET)

    return {
        done:true,
        data:decoded
    }

} catch (err) {
    
    return {
        done:false,
        data:null
    }
}

}


module.exports = {
    generateAccessToken,checkToken
}