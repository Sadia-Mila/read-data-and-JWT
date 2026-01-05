const mongoose = require('mongoose');
const { Schema } = mongoose;

const Mila = new Schema({
    name: String, 
    email: String, 
    password: String, 
    token: String, 
})

module.exports = mongoose.model("userList", Mila)