import mongoose from 'mongoose';
// import dotenv from 'dotenv';



// const connectToMongoDB = async () => {
//   try {
//     await mongoose.connect(
//        "mongodb://localhost:27017/NoteApp",
//       {
//         useNewUrlParser: true,
//         useUnifiedTopology: true,
//       }
//     );
//     console.log(' Connected to MongoDB');
//   } catch (error) {
//     console.error(' DB Connection Failed:', error.message);
//     process.exit(1);
//   }
// };

// export default connectToMongoDB;

const connectToMongoDB = async() => {
 try{
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
 });
    console.log("Connected to MongoDB")
 }
    catch(error){
      console.log("DB Connection Failed",error.message);
    }
};

export default connectToMongoDB; 
