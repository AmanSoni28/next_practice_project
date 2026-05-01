import mongoose from "mongoose";

interface Iuser {
    _id?:mongoose.Types.ObjectId,
    name?:string,                //optional not required
    image?:string,
    email:string,
    password?:string,
    createdAt?:Date,
    updatedAt?:Date
}


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
    },
    image:{
        type:String
    }
}, {timestamps: true});

export const User = mongoose.models.User || mongoose.model("User",userSchema)               




//<---------------------------Notes------------------------------>
//export const User = mongoose.models.User || mongoose.model("User",userSchema)   

//🚨 The problem
// In normal Node.js apps, you define a model once and you're done.
// But in Next.js, files can reload multiple times during development (Hot Reload / Fast Refresh).
// So this line can run again and again.

// 👉 If you write only:
// mongoose.model("User", userSchema)

// You’ll get this error:
// OverwriteModelError: Cannot overwrite `User` model once compiled

// ✅ What this code does
// mongoose.models.User || mongoose.model("User", userSchema)

// It means:
// If model already exists → use it
// If not → create it

// 🔍 Breakdown
// mongoose.models.User
// → checks if model is already created
// mongoose.model("User", userSchema)
// → creates new model if it doesn’t exist

