import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Conectado correctamente");
  } catch (err) {
    console.log("Error al conectar MongoDB: ", err);
    process.exit(1);
  }
};
