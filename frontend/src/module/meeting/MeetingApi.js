import { fetchApi } from "../../api/fetchApi";
export const createMeeetingApi = async (title) => {
  try {
    const res = await fetchApi("/meeting/create", {
      method: "POST",
      body: {
        title: title || "Phòng họp mới",
      },
    });
    return res.data;
  } catch (error) {
    console.error("Lỗi gọi API createMeeeting: ", error);
    throw error;
  }
};
export const joinMeetingApi = async (meetingId, participantName = "Khách") => {
  try {
    // Thường sử dụng phương thức POST để Backend sinh ra token mới cho người tham gia
    const res = await fetchApi(`/meeting/${meetingId}/join`, {
      method: "POST",
      body: {
        userName: participantName, // Gửi thêm tên người tham gia nếu Backend cần
      },
    });
    console.log(res);
    return res.data ? res.data : res.token;
  } catch (error) {
    console.error(`Lỗi gọi API joinMeeting cho phòng ${meetingId}: `, error);
    throw error;
  }
};
