import Image from "next/image";
import Navbar from "./Components/Navbar";
import Webheader from "./Components/Webheader";
import Webnavigation from "./Components/Webnavigation";
import Herolayout from "./Components/Herolayout";

export default function Home() {
  return (
    <div>
      <Webheader />
      <Navbar />
      <Webnavigation />
      <Herolayout />
    </div>
  );
}
