import { createContext, useContext, useState } from "react";
import { createMeeetingApi } from "./MeetingApi";

const MeetingAppContext = createContext();
export const useMeetingContext = () => useContext(MeetingAppContext);
export default function MeetingContext({ children }) {
  // Chỉ lưu trữ dữ liệu, không gọi hook của Cloudflare ở đây
  const [token, setToken] = useState(null);
  const [meetingId, setMeetingId] = useState(null);

  const createRoom = async (title) => {
    try {
      const res = await createMeeetingApi(title);
      setToken(res.token);
      setMeetingId(res.id);
      return res;
    } catch (error) {
      console.error("Lỗi khi gọi API tạo phòng:", error);
      throw error;
    }
  };

  const value = {
    createRoom,
    token,
    setToken,
    meetingId,
  };

  return (
    <MeetingAppContext.Provider value={value}>
      {/* Context giờ rất nhẹ, chỉ truyền dữ liệu xuống dưới */}
      {children}
    </MeetingAppContext.Provider>
  );
}
