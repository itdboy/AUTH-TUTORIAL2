import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,   
        required: true, 
    },  
    email: {
        type: String,
        required: true,     
        unique: true,   
    },
    password: {
        type: String,
        required: true,
    },
    lastLogin: {
        type: Date,
        default: null,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    resetPasswordToken: {
        type: String,
        default: null,
    },
    resetPasswordExpiresAt: {
        type: Date,
        default: null,
    },
    verificationToken: {
        type: String,
        default: null,
    },
    verificationTokenExpiresAt: {
        type: Date,
        default: null,
    },
}, { timestamps: true });       
export const User = mongoose.model("User", userSchema);         
export default User;
 