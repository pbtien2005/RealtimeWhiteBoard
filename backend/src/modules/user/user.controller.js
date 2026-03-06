import * as userService from "./user.service.js";

export const handleRegister = async (req, res) => {
  try {
    const result = await userService.registerUser(req.body);
    res.status(201).json({ message: "Đăng ký thành công", data: result });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const handleLogin = async (req, res) => {
  try {
    const result = await userService.loginUser(req.body);
    res.status(200).json({ message: "Đăng nhập thành công", ...result });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};
