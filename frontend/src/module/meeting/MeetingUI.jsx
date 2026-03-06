import { useRealtimeKitMeeting } from "@cloudflare/realtimekit-react";
import { RtkMeeting } from "@cloudflare/realtimekit-react-ui";

export default function MeetingUI({ meeting }) {
  // const { meeting } = useRealtimeKitMeeting();
  return (
    <div style={{ height: "480px" }}>
      <RtkMeeting mode="fill" meeting={meeting} showSetupScreen={true} />
    </div>
  );
}
