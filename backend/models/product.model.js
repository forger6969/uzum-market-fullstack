const { default: mongoose, Schema } = require("mongoose");

const productSchema = mongoose.Schema({

    name:{type:String , required:[true , "Название продукта обязательно"]},
    describtion:{type:String , required:[true , 'Описание продукта обязательно']},
    additional_data:[
       {
      key: String,
      value: String
    }
    ],
    price:{type:Number,required:[true , "Цена продукта обязательно"]},
    amount:{type:Number , required:[true ,"Количество товара обязательно"]},
    reviews:[

        {
            author:{type:Schema.ObjectId , ref:"User"},
            review:{type:String},
            rating:{type:Number , min:[1, 'Минимальная оценка 1'] , max:[5, 'Маскимальная оценка 5']}
        },

    ],
    variants:[

        {
            option:{type:String},
            variants:[
                {
                    name:{type:String},
                    count:{type:Number},
                    price:{type:String}
                }
            ]
        }

    ],
    rassrochka_price:{
        24:{type:Number},
        12:{type:Number},
        6:{type:Number},
        3:{type:Number}
    }
})