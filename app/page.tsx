import { AgentChat } from "../components/AgentChat";
import { sendToAgent } from "../00-learn/01-basics/09-forcing-too-use";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center justify-center w-full">
        <h1 className="text-2xl font-bold mb-4">Agent Chat Demo</h1>
        <AgentChat sendMessage={sendToAgent} />
      </main>
    </div>
  );
}
