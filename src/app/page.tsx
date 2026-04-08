import { WallCalendar } from "@/components/Calendar";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-gray-50">
      <WallCalendar />
      <p className="mt-6 text-xs text-gray-300 tracking-widest uppercase">
        Wall Calendar — Interactive Component
      </p>
    </main>
  );
}
