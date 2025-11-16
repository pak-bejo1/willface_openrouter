import Image from "next/image";
import Navheader from "./components/Navheader";
import Camera from "./components/Camera";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-gray-950 min-h-screen py-8">
      <div className="space-y-8 max-w-3xl mx-auto px-4" >
        <Navheader />
        <Camera />
        <Footer />
      </div>
    </main>
  );
}
