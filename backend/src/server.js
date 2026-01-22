import app from "./app.js";

const PORT = process.env.PORT || 5000;

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  console.error("UNHANDLED REJECTION:", reason);
});

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  console.error("UNCAUGHT EXCEPTION:", error);
});

const server = app.listen(PORT, () => {
  console.log(`ProofGov backend running on port ${PORT}`);
});

// Handle server errors
server.on("error", (error) => {
  console.error("SERVER ERROR:", error);
});
