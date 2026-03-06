import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT;

// Giả lập kết nối DB
const connectDB = async () => {
  console.log("MongoDB connected successfully");
};

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
