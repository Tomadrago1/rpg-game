import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();
const dbURI = process.env.MONGO_URI 

export const db_connector = async () => {

    try {
        await mongoose.connect(dbURI);
        console.log("Base de datos conectada exitosamente a MongoDB Atlas");
    } catch (error) {
        console.error("Error al conectar a la base de datos:", error);
        process.exit(1);
    }
}