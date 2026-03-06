import React, { useState } from "react";
import { fetchApi } from "../../api/fetchApi";
const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setStatus({ type: "", message: "" });
    setFormData({ username: "", email: "", password: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const endpoint = isLogin ? "/user/login" : "/user/register";
    const payload = isLogin
      ? { email: formData.email, password: formData.password }
      : formData;

    try {
      const response = await fetchApi(endpoint, {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        throw new Error(data.message || "Có lỗi xảy ra từ server");
      }

      if (isLogin) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response.user));
        setStatus({
          type: "success",
          message: "Đăng nhập thành công! Đang chuyển hướng...",
        });

        // TODO: Chuyển hướng vào phòng WhiteBoard / Video Call
        // window.location.href = '/board';
      } else {
        setStatus({
          type: "success",
          message: "Đăng ký thành công! Vui lòng đăng nhập.",
        });
        setIsLogin(true);
      }
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    }
  };

  return (
    // Background xám nhạt (bg-gray-100), full màn hình, căn giữa nội dung
    <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans p-4">
      {/* Khung Card chính: Nền trắng, bo góc, có bóng đổ nhẹ */}
      <div className="bg-white p-8 rounded-lg shadow-sm w-full max-w-md border border-gray-200">
        {/* Header */}
        <h2 className="text-2xl font-bold text-center text-black mb-2">
          {isLogin ? "ĐĂNG NHẬP" : "ĐĂNG KÝ TÀI KHOẢN"}
        </h2>
        <p className="text-sm text-center text-gray-500 mb-6">
          {isLogin
            ? "Chào mừng bạn quay trở lại"
            : "Trải nghiệm bảng vẽ thời gian thực cùng nhau"}
        </p>

        {/* Thông báo lỗi/thành công */}
        {status.message && (
          <div
            className={`p-3 mb-4 text-sm rounded-md text-center font-medium ${
              status.type === "error"
                ? "bg-red-50 text-red-600 border border-red-200"
                : "bg-green-50 text-green-600 border border-green-200"
            }`}
          >
            {status.message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Ô nhập Username (Chỉ hiện khi đăng ký) */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Tên hiển thị
              </label>
              <input
                type="text"
                name="username"
                placeholder="Ví dụ: Tien Pham"
                value={formData.username}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-50 text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
              />
            </div>
          )}

          {/* Ô nhập Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-50 text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
            />
          </div>

          {/* Ô nhập Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Mật khẩu
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md bg-gray-50 text-black focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
            />
          </div>

          {/* Nút Submit */}
          <button
            type="submit"
            className="w-full bg-black text-white font-bold py-3 px-4 rounded-md hover:bg-gray-800 transition-colors mt-2"
          >
            {isLogin ? "ĐĂNG NHẬP" : "ĐĂNG KÝ"}
          </button>
        </form>

        {/* Chuyển đổi trạng thái */}
        <div className="text-center mt-6 text-sm text-gray-500">
          {isLogin ? (
            <p>
              Chưa có tài khoản?{" "}
              <span
                onClick={toggleMode}
                className="text-black font-bold cursor-pointer hover:underline"
              >
                Đăng ký ngay
              </span>
            </p>
          ) : (
            <p>
              Bạn đã có tài khoản?{" "}
              <span
                onClick={toggleMode}
                className="text-black font-bold cursor-pointer hover:underline"
              >
                Đăng nhập
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
