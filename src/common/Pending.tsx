
import { Lottie } from "lottie-react";
import PendingAnimation from "../assets/lottiFile/Pending confirmation.json";

export default function Pending() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-64">
        <Lottie
          src={PendingAnimation}
          loop={true}
          autoplay={true}
        />
      </div>
    </div>
  );
}
