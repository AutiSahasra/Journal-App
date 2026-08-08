const mongoose=require('mongoose')

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        minLength: 3
    },

    password: {
        type: String,
        required: true
    }
});

const User = mongoose.model('user', userSchema);
module.exports = User;