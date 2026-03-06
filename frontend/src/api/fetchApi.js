// src/utils/apiClient.js

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

/**
 * Hàm fetch dùng chung cho toàn bộ Frontend
 * @param {string} endpoint - Đường dẫn API (vd: '/meetings/create')
 * @param {object} options - Cấu hình method, body, custom headers...
 */
export async function fetchApi(
  endpoint,
  { method = "GET", body, headers = {}, ...customConfig } = {},
) {
  // 1. Tự động lấy Token đăng nhập của User (nếu app bạn có tính năng Login)
  // Ví dụ: Lấy từ localStorage hoặc Zustand/Redux store
  //   const userToken = localStorage.getItem("user_access_token");

  // 2. Cấu hình Headers mặc định
  const defaultHeaders = {
    "Content-Type": "application/json",
    // Nếu có token đăng nhập, tự động gắn vào mọi request
    // ...(userToken && { Authorization: `Bearer ${userToken}` }),
    ...headers, // Ghi đè header nếu được truyền vào từ bên ngoài
  };

  // 3. Cấu hình Request
  const config = {
    method,
    headers: defaultHeaders,
    ...customConfig,
  };

  // Nếu có body và là dạng Object, tự động stringify
  if (body && typeof body === "object") {
    config.body = JSON.stringify(body);
  }

  try {
    // 4. Gọi API
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    // 5. Bắt lỗi HTTP (400, 401, 403, 500...)
    if (!response.ok) {
      // Xử lý riêng trường hợp hết hạn token đăng nhập (401 Unauthorized)
      if (response.status === 401) {
        console.warn("Token hết hạn, đang đăng xuất...");
        // localStorage.removeItem("user_access_token");
        // window.location.href = "/login";
      }

      // Cố gắng đọc nội dung lỗi từ Backend trả về
      const errorData = await response.json().catch(() => ({}));
      const errorMessage =
        errorData.message || errorData.error || `Lỗi HTTP: ${response.status}`;

      throw new Error(errorMessage);
    }

    // 6. Xử lý trường hợp API không trả về body (204 No Content)
    if (response.status === 204) {
      return null;
    }

    // Trả về data sạch sẽ
    return await response.json();
  } catch (error) {
    // Ném lỗi ra để các component UI (như CreateMeeting) dùng try...catch bắt được
    return Promise.reject(error);
  }
}
