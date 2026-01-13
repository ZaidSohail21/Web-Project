import Hero2 from "./Hero2";
import InfoBox from "./Infobox";
import VideoDemo from "./Video";

export default function WhiteDiv() {
  return (
    <div className="bg-white w-full rounded-4xl shadow-lg px-6 py-20">
      <VideoDemo />
      <InfoBox />
      <Hero2 />
    </div>
  );
}
