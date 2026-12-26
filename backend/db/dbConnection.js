import mongoose from "mongoose";

const dbConnection = async () => {
    await mongoose.connect(process.env.MONGODB_URI)
        .then(() => console.log("connected"))
        .catch(() => console.log("DB connection problem"))
}
export default dbConnection;