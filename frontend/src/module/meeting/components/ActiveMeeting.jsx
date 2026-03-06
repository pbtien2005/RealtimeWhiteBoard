import { useEffect, useState, useRef } from "react";
import {
  useRealtimeKitClient,
  RealtimeKitProvider,
} from "@cloudflare/realtimekit-react";
import { RtkMeeting } from "@cloudflare/realtimekit-react-ui"; // Import lại UI tổng
import { useMeetingContext } from "../MeetingContext";
import MeetingUI from "../MeetingUI";
import WhiteboardController from "./WhiteboardController";
export default function ActiveMeeting() {
  const { token } = useMeetingContext();
  const [meeting, initMeeting] = useRealtimeKitClient();
  const [hostId, setHostId] = useState("");
  // State quản lý việc đã vào phòng hay chưa
  const [isJoined, setIsJoined] = useState(false);
  const hasInit = useRef(false);

  // 1. KHỞI TẠO SDK (Chỉ 1 lần)
  useEffect(() => {
    if (token && !hasInit.current) {
      hasInit.current = true;
      initMeeting({
        authToken: token,
        defaults: { audio: false, video: false },
      }).catch((err) => console.error("Lỗi init:", err));
    }
  }, [token, initMeeting]);

  // 2. ÉP JOIN PHÒNG NGẦM (Bỏ qua cái nút xanh bị lỗi)
  useEffect(() => {
    if (meeting && !isJoined) {
      meeting
        .joinRoom("Khách tham gia") // Bạn có thể truyền tên thật của user vào đây
        .then(() => {
          console.log("Ép Join thành công!");
          setIsJoined(true); // Kích hoạt render UI
        })
        .catch((err) => console.error("Lỗi joinRoom:", err));
    }
  }, [meeting, isJoined]);

  // 3. MÀN HÌNH CHỜ TRONG LÚC ĐANG ÉP JOIN
  if (!isJoined) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-slate-900 text-white gap-4">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="font-medium text-lg">
          Đang thiết lập phòng họp an toàn...
        </p>
      </div>
    );
  }

  // 4. KHI ĐÃ JOIN XONG, RENDER GIAO DIỆN CHÍNH
  // Do ta đã join thành công ở bước 2, RtkMeeting sẽ nhảy thẳng vào màn hình gọi Video!
  return (
    <div className="h-screen w-full bg-black">
      <RealtimeKitProvider value={meeting}>
        <MeetingUI meeting={meeting} />
        <WhiteboardController meeting={meeting} hostId={hostId} />
      </RealtimeKitProvider>
    </div>
  );
}
