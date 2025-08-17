import app from "./app";
import { Server } from "http";
import mongoose from "mongoose";
import { envVars } from "./app/config/env";

let server: Server;

const startServer = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://mongoDb:mongoDb@cluster0.cpxrc.mongodb.net/tour-management-backend?retryWrites=true&w=majority&appName=Cluster0"
    );

    console.log("Connected to DB");

    server = app.listen(envVars.PORT, () => {
      console.log(`server is listening to port ${envVars.PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();

process.on("SIGTERM", () => {
  console.log("Sigterm signal recieved. Server is running down");

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }

  process.exit(1);
});
process.on("SIGINT", () => {
  console.log("Sigint signal recieved. Server is running down");

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }

  process.exit(1);
});


process.on("unhandledRejection", (err) => {
  console.log("Unhandeled rejection detected. Server is running down" , err);

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }

  process.exit(1);
});

process.on("uncaughtException", (err) => {
  console.log("Uncaught exception detected. Server is running down" , err);

  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }

  process.exit(1);
});

// unhandled rejection error 
// Promise.reject(new Error("I forgot to catch this promise"))

// uncaught exception error 
// throw new Error ("If i forgot to handle this local error")
