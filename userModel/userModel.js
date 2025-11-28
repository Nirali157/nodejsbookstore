const mongoose=require('mongoose')
const userModel=mongoose.Schema({
    bookname:{
        type:String
    },
    author:{
        type:String
    },
    price:{
        type:String
    },
    description:{
        type:String
    }
})

const user=mongoose.model("bookstore",userModel)
module.exports=user