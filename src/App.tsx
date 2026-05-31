import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#08060d] p-8 font-mono flex flex-col items-center justify-center">
      {/* Neo-Brutalism Container */}
      <div className="w-full max-w-4xl bg-white border-4 border-black p-8 rounded-none shadow-[8px_8px_0px_#000] space-y-8">
        
        {/* Header */}
        <div className="border-b-4 border-black pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
              NeoFeed Client
            </h1>
            <p className="text-sm font-bold text-gray-600 mt-2">
              React + Vite + TailwindCSS v4 Running!
            </p>
          </div>
          <div className="bg-[#aa3bff] text-white border-2 border-black px-4 py-2 text-sm font-bold shadow-[3px_3px_0px_#000] self-start md:self-auto">
            Live Room Basecamp
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Count */}
          <div className="border-4 border-black p-6 bg-[#A8E6CF] shadow-[4px_4px_0px_#000] flex flex-col justify-between min-h-[160px]">
            <h2 className="text-xl font-bold uppercase tracking-wide">Interactive</h2>
            <p className="text-xs font-bold text-gray-700 my-2">Test React State and Tailwind HMR</p>
            <button
              onClick={() => setCount((c) => c + 1)}
              className="mt-auto w-full bg-white border-2 border-black py-2 text-sm font-black uppercase tracking-wider hover:bg-[#aa3bff] hover:text-white transition-colors duration-150 shadow-[2px_2px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              Count is: {count}
            </button>
          </div>

          {/* Card 2: Design Styles */}
          <div className="border-4 border-black p-6 bg-[#FFD3B6] shadow-[4px_4px_0px_#000] flex flex-col justify-between min-h-[160px]">
            <h2 className="text-xl font-bold uppercase tracking-wide">Vibe & Style</h2>
            <p className="text-xs font-bold text-gray-700 my-2">Neo-Brutalism & Y2K Bento layouts configured.</p>
            <div className="text-xs font-black bg-white border border-black p-2 mt-auto">
              BORDER: 4px Solid Black
            </div>
          </div>

          {/* Card 3: Status */}
          <div className="border-4 border-black p-6 bg-[#FFAAA6] shadow-[4px_4px_0px_#000] flex flex-col justify-between min-h-[160px]">
            <h2 className="text-xl font-bold uppercase tracking-wide">Architecture</h2>
            <p className="text-xs font-bold text-gray-700 my-2">Using standardized kebab-case naming rules.</p>
            <div className="text-xs font-black bg-white border border-black p-2 mt-auto">
              TYPES: src/common/types
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-[#aa3bff] text-white border-4 border-black p-4 text-center font-bold text-sm uppercase">
          ⚡ Ready to build Personal Canvas, Custom Chatroom, and Whiteboard Basecamp!
        </div>

      </div>
    </div>
  )
}

export default App
