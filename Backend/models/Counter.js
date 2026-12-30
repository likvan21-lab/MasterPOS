const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema({
_id: {
    type: String,
    required: true,
},
sequence_value:{
    type: Number,
    required: true,
    default: 0,
    validate:{
        validator: Number.isInteger,
        message: "{VALUE} is not an integer"
    }
},
},{
timestamps: true
})

module.exports= mongoose.model('Counter', counterSchema);