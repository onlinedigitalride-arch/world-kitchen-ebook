import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const spiceParticles = Array.from({length:25},(_,i)=>({
  id:i, emoji:['🌶️','🧄','🫚','🫙','🌿','⭐','🔥'][i%7],
  x:Math.random()*90+5, y:Math.random()*80+10, delay:Math.random()*4, size:Math.random()*20+14
}))

export default function Cover() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center" style={{background:'radial-gradient(ellipse at center, #2D1810 0%, #1A0F0A 100%)'}}>
      {/* Floating spice particles */}
      {spiceParticles.map(p=>(
        <motion.div key={p.id} className="absolute pointer-events-none select-none"
          style={{left:`${p.x}%`,top:`${p.y}%`,fontSize:p.size,opacity:0.15}}
          animate={{y:[-8,8,-8],rotate:[-5,5,-5]}} transition={{duration:4+p.delay,repeat:Infinity,ease:'easeInOut',delay:p.delay}}
        >{p.emoji}</motion.div>
      ))}

      {/* Cover content */}
      <motion.div initial={{opacity:0,y:60}} animate={{opacity:1,y:0}} transition={{duration:1.2}} className="text-center relative z-10 px-8 max-w-2xl">
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}} className="text-yellow-600 text-xs tracking-[0.6em] uppercase mb-8">A Culinary Journey Around The Globe</motion.p>

        <motion.h1 initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{delay:0.5,duration:0.8}}
          className="font-serif text-7xl md:text-9xl font-black leading-none mb-4"
          style={{background:'linear-gradient(135deg,#C9962A,#F5EDD6,#C9962A)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}
        >WORLD<br/>KITCHEN</motion.h1>

        <motion.div initial={{scaleX:0}} animate={{scaleX:1}} transition={{delay:1,duration:0.8}} className="h-px bg-gradient-to-r from-transparent via-yellow-600 to-transparent mb-6"/>

        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}} className="font-serif text-2xl italic text-yellow-200/70 mb-2">50 Dishes, Infinite Stories</motion.p>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.4}} className="text-gray-500 text-sm tracking-widest mb-12">
          40 MAINS · 5 DESSERTS & SWEETS · 5 BEVERAGES
        </motion.p>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.6}} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contents" className="px-10 py-4 font-semibold tracking-widest uppercase text-sm text-black rounded-full transition-all hover:scale-105"
            style={{background:'linear-gradient(135deg,#C9962A,#E8B84B)'}}>Open eBook →</Link>
          <a href="#" className="px-10 py-4 glass rounded-full font-semibold tracking-widest uppercase text-sm text-yellow-400 hover:border-yellow-400 transition-all">Download PDF</a>
        </motion.div>
      </motion.div>

      {/* Bottom flourish */}
      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2}} className="absolute bottom-8 text-gray-600 text-xs tracking-widest">FORGE3D AGENCY · WORLD KITCHEN COLLECTION</motion.p>
    </div>
  )
}
