import Tabs from "./components/Tabs";
import Gallery from "./components/GalleryWidget";

export default function App() {
  return (
    <div className="min-h-screen bg-[#1E1E1E] flex justify-end">
      {/* Left side empty for laptop */}
      <div className="hidden md:block flex-1"></div>

      {/* Right side widgets */}
      <div className="w-full md:w-1/2 max-w-3xl p-8 flex flex-col gap-10">
        <Tabs />
        <Gallery />
      </div>
    </div>
  );
}
