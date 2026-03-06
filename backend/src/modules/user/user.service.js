import User from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Nghiệp vụ Đăng ký
export const registerUser = async (userData) => {
  const { email, password, username } = userData;

  // 1. Check trùng email
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new Error("Email này đã được đăng ký!");

  // 2. Mã hóa mật khẩu
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // 3. Lưu vào DB
  const user = await User.create({
    username,
    email,
    password: hashedPassword,
  });

  return { id: user._id, username: user.username, email: user.email };
};

// Nghiệp vụ Đăng nhập
export const loginUser = async (loginData) => {
  const { email, password } = loginData;

  // 1. Tìm user theo email
  const user = await User.findOne({ email });
  if (!user) throw new Error("Email hoặc mật khẩu không chính xác!");

  // 2. Kiểm tra mật khẩu
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Email hoặc mật khẩu không chính xác!");

  // 3. Tạo JWT Token
  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET || "secret_key_mac_dinh",
    { expiresIn: "1d" },
  );

  return {
    token,
    user: { id: user._id, username: user.username, email: user.email },
  };
};
