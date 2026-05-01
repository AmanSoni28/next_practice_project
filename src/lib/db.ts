import { connect } from "mongoose"

let mongodbUrl= process.env.MONGODB_URL
if(!mongodbUrl){
    throw new Error("mongodb url is not found")
}

let cached= global.mongoose                     //global.mongoose declayer in types.d.ts

if(!cached){
    cached=global.mongoose={conn:null,promise:null}
}

const connectDB=async ()=>{
  // ✅ reuse connection
  if(cached.conn){
    // console.log("Cached DB Connected")
    return cached.conn
  }

  // ✅ create new connection
  if(!cached.promise){
    cached.promise = connect(mongodbUrl).then((c)=>c.connection)
  }

  try {
    cached.conn=await cached.promise
    // console.log("DB Connected")
  } catch (error) {
    cached.promise = null;
    throw error
  }

  return cached.conn
}

export default connectDB



// <---------------Notes------------>
// In Next.js, due to hot reload and serverless behavior, code runs multiple times. So we store the DB connection in a global variable to avoid creating multiple connections. Using declare global var allows TypeScript to recognize that global cache.