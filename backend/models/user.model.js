const { default: mongoose, Schema } = require("mongoose");

const userSchema = mongoose.Schema({
    email:{type:String,required:true,unique:[true , "Пользователь с такой почтой уже существует!"]},
    password:{type:String , required:[true , "Пароль обязателен"] , select:false},
    orders_history:[
        {type:Schema.ObjectId , ref:"Order"}
    ],
})