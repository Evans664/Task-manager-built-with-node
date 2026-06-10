const mongoose = require('mongoose')
const {Schema} = mongoose

const taskSchema = new Schema ({
    text:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean,
        default:false
    }
}, {
    timestamps: true
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task