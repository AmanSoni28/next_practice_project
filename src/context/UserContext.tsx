'use client'
import axios from 'axios'
import { useSession } from 'next-auth/react'
import React, { useContext, useEffect, useState } from 'react'

type userContextType={
user:userType | null | undefined,
setUser:(user:userType)=>void
}

type userType={
  name:string,
  email:string,
  id:string,
  image?:string 
}


export const userDataContext=React.createContext<userContextType | undefined>(undefined)


function UserContext({children}:{children:React.ReactNode}) {
  const [user,setUser]=useState<userType | null>(null)
  const session=useSession()

const data={
  user,setUser
}

useEffect(()=>{
async function getUser() {
  try {
    const result=await axios.get("/api/user")
    setUser(result.data)
  } catch (error) {
    console.log(error)
  }
}
getUser()
},[session])
  return (
    <userDataContext.Provider value={data}>
      {children}
    </userDataContext.Provider>
  )
}

export default UserContext




// <-----------------------Notes---------------------->
// 🧠 Line-by-line explanation

// 1️⃣ Enable Client Component
// 'use client'

// Required in Next.js App Router
// Allows:
// hooks (useState, useEffect)
// browser APIs

// 2️⃣ Imports
// import axios from 'axios'
// Used to call your backend API (/api/user)

// import { useSession } from 'next-auth/react'
// Gets logged-in user session from NextAuth

// import React, { useContext, useEffect, useState } from 'react'
// React hooks:
// useState → store user
// useEffect → fetch user
// useContext → consume context

// 🧩 Type Definitions
// 3️⃣ Context type
// type userContextType = {
//   user: userType | null | undefined,
//   setUser: (user: userType) => void
// }

// Defines what context will provide:
// user → current user data
// setUser → function to update user

// 4️⃣ User type
// type userType = {
//   name: string,
//   email: string,
//   id: string,
//   image?: string
// }

// Structure of user object
// image is optional

// 🧩 Create Context
// 5️⃣ Create context
// export const userDataContext = React.createContext<userContextType | undefined>(undefined)

// Creates global context
// Default value = undefined
// Helps detect if used outside provider

// 🧩 Provider Component
// 6️⃣ Component start
// function UserContext({ children }: { children: React.ReactNode }) {

// Wrapper component
// Will wrap your app
// children = nested components

// 7️⃣ State for user
// const [user, setUser] = useState<userType | null>(null)

// 8️⃣ Get session
// const session = useSession()

// Gives:
// session.data
// session.status
// Used to detect login state

// 9️⃣ Context value object
// const data = {
//   user,
//   setUser
// }

// This will be shared globally

// 🔄 Fetch user from API
// 🔟 useEffect
// useEffect(() => {

// Runs when component mounts or session changes

// 1️⃣1️⃣ Async function
// async function getUser() {

// Function to fetch current user

// 1️⃣2️⃣ API call
// const result = await axios.get("/api/user")

// Calls your backend
// Gets user data from DB

// 1️⃣3️⃣ Save user
// setUser(result.data)

// 1️⃣4️⃣ Error handling
// console.log(error)

// Logs error if API fails

// 1️⃣5️⃣ Call function
// getUser()

// Executes API call

// 1️⃣6️⃣ Dependency
// }, [session])

// Runs whenever session changes
// Example:
// login → fetch user
// logout → re-run

// 🧩 Provide Context
// 1️⃣7️⃣ Return provider
// return (
//   <userDataContext.Provider value={data}>
//     {children}
//   </userDataContext.Provider>
// )

// Makes user available globally
// Any child can access it

// 1️⃣8️⃣ Export component
// export default UserContext

// Allows usage in layout/app

// 🔄 Full Flow
// Login → session changes → useEffect runs → API call → user stored → available globally



// 🧠 Interview answer
// I use React Context to store global user state. When the session changes, I fetch user data from the backend and store it in context so it can be accessed throughout the application.