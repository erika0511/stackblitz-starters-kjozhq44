import QuizGame from "./QuizGame";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* 背景裝飾 (會呼吸的光球) */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[20%] right-[20%] w-72 h-72 bg-pink-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob" style={{ animationDelay: '4s' }}></div>
      
      {/* 遊戲組件 */}
      <QuizGame />
      
    </main>
  );
}