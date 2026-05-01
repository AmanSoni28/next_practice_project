import authOptions from "@/lib/auth";
import { uploadOnCloudinary } from "@/lib/cloudinary";
import connectDb from "@/lib/db";
import { User } from "@/model/user.model";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    try {
        await connectDb()
        const session=await getServerSession(authOptions)                 //Gets current logged-in user
        if(!session || !session.user.email || !session.user.id){
            return NextResponse.json(
                {message:"user does not have session"},
                {status:400}
            )
        }

      const formData=await req.formData()
      const name=formData.get("name") as string
      const file=formData.get("file") as Blob | null

      let imageUrl;

      if(file){
        imageUrl=await uploadOnCloudinary(file)
      }

   const user = await User.findByIdAndUpdate(session.user.id,{
    name,image:imageUrl
   },{new:true}).select("-password")

   if(!user){
     return NextResponse.json(
                {message:"user not found"},
                {status:400}
            )
   }

   return NextResponse.json(
                user,
                {status:200}
            )

    } catch (error) {
          return NextResponse.json(
                {message:`edit error ${error}`},
                {status:500}
            )
    }
}





// <----------------------Notes---------------------------->
// const session = await getServerSession(authOptions)

// The session comes from NextAuth

// 🔄 Full data flow (IMPORTANT)
// Login → NextAuth → JWT → Cookie → getServerSession() → session

// Note: take the data fron NextAuth
// in frontend : useSeeeion() hook use
// in backend : getServerSession() use

// 🧠 Interview answer
// In NextAuth, session data can be accessed on the frontend using useSession and on the backend using getServerSession, which reads the JWT from cookies and returns the authenticated user data.