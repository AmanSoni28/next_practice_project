import { User } from "@/model/user.model";
import bcrypt from "bcryptjs";
import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials";
import connectDB from "./db";
import GoogleProvider from "next-auth/providers/google";

const authOptions:NextAuthOptions={
  providers:[
     CredentialsProvider({                      //CredentialsProvider use when login using email and password
      name: "Credentials",
      credentials: {                            //these two fields take from frontend 
        email:{label:"Email",type:"text"},
        password:{label:"Password",type:"password"}
      },

      async authorize(credentials) {
        let email = credentials?.email
        let password = credentials?.password

        if(!email || !password){
            throw new Error("email or password required")
        }

        await connectDB();

        const user = await User.findOne({ email });

        if (!user) throw new Error("User not found");

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) throw new Error("Invalid password");

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          image:user.image
        };
      },

    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!
    })
  ],

  callbacks: {      
    
    async signIn({account,user}){                 
      try {
        if(account?.provider=="google"){                         //run when login/registrer using google
          await connectDB(); 
          let exisUser = await User.findOne({email:user?.email})
          if(!exisUser){
              exisUser = await User.create({
                  name:user?.name,
                  email:user?.email,
                  image:user?.image
              })
          }
          user.id=exisUser._id as string
        }
        return true;
      } catch (error) {
        console.log(error);
        return false;
      }
    },
    
    //put the user detail in token
    async jwt({token,user}){                     //user have all the values which is return by providers
      if(user){
        token.id=user.id,
        token.name=user.name,
        token.email=user.email,
        token.image=user.image
      }
      return token;

      },

    //put the token detail in session
    session({session,token}){                          //session.user doesn’t have id so we declare in 'next-auth.d.ts' file
      if(session.user){
        session.user.id=token.id as string
        session.user.name=token.name
        session.user.email=token.email
        session.user.image=token.image as string
      }
      return session;
    }
  },

  session: {
    strategy: "jwt",                    //take the data from jwt
    maxAge:30*24*60*60                  //session take the time in second , 30 Days
  },

  pages: {
    signIn: "/login",                  // custom login page
    error:  "/login",                  // if any error occur then also on login page
  },

  secret: process.env.NEXTAUTH_SECRET,
}



export default authOptions



//I use CredentialsProvider for email/password login, validate user using bcrypt, and store user data in JWT using the jwt callback. Then I expose it to the frontend using the session callback.



//in NextAuth whan we use google authentication then take GOOGLE_CLIENT_SECRET and GOOGLE_CLIENT_ID from google cloud console : https://console.cloud.google.com/apis/credentials?project=crack-adapter-494217-e4



// step of fined GOOGLE_CLIENT_SECRET and GOOGLE_CLIENT_ID 

//👉 https://console.cloud.google.com/

// 🚀 What to do after opening
// Create / Select Project
// Go to:
// 👉 APIs & Services → Credentials
// Click:
// 👉 Create Credentials → OAuth Client ID
// Configure:
// Application type: Web application

// Add Redirect URI:

// http://localhost:3000/api/auth/callback/google

// Copy:
// GOOGLE_CLIENT_ID
// GOOGLE_CLIENT_SECRET

