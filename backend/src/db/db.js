const mongoose = require("mongoose")

const connectToDb = async ()=>{
    try {
        mongoose.connect(`${process.env.MONGO_URL}`)
        .then(()=>{
            console.log("Connected to DB");   
        })
    } catch (error) {
        console.log(error);
    }
}


module.exports = connectToDb