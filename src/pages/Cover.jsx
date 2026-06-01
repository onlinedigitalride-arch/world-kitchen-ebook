import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const spiceParticles = Array.from({length:25},(_,i)=>({
  id:i, emoji:['🌶️','🧄','🫚','🫙','🌿','⭐','🔥'][i%7],
  x:Math.random()*90+5, y:Math.random()*80+10, delay:Math.random()*4, size:Math.random()*20+14
}))

export default function Cover() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center"
      style={{background:'linear-gradient(135deg, #FFFDF7 0%, #FFF8EC 50%, #FFF3E0 100%)'}}>
      {spiceParticles.map(p=>(
        <motion.div key={p.id} className="absolute pointer-events-none select-none"
          style={{left:`${p.x}%`,top:`${p.y}%`,fontSize:p.size,opacity:0.2}}
          animate={{y:[-8,8,-8],rotate:[-5,5,-5]}} transition={{duration:4+p.delay,repeat:Infinity,ease:'easeInOut',delay:p.delay}}
        >{p.emoji}</motion.div>
      ))}
      <motion.div initial={{opacity:0,y:60}} animate={{opacity:1,y:0}} transition={{duration:1.2}} className="text-center relative z-10 px-8 max-w-2xl">
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}} className="text-amber-600 text-xs tracking-[0.6em] uppercase mb-8 font-medium">A Culinary Journey Around The Globe</motion.p>
        <motion.h1 initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}} transition={{delay:0.5,duration:0.8}}
          className="font-serif text-7xl md:text-9xl font-black leading-none mb-4"
          style={{background:'linear-gradient(135deg,#C9962A,#8B4513,#C9962A)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}
        >WORLD<br/>KITCHEN</motion.h1>
        <motion.div initial={{scaleX:0}} animate={{scaleX:1}} transition={{delay:1,duration:0.8}} className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mb-6"/>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}} className="font-serif text-2xl italic text-amber-700/70 mb-2">50 Dishes, Infinite Stories</motion.p>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.4}} className="text-gray-400 text-sm tracking-widest mb-12">40 MAINS · 5 DESSERTS & SWEETS · 5 BEVERAGES</motion.p>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.6}} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contents" className="px-10 py-4 font-semibold tracking-widest uppercase text-sm text-white rounded-full transition-all hover:scale-105 shadow-lg shadow-amber-100"
            style={{background:'linear-gradient(135deg,#C9962A,#E8B84B)'}}>Open eBook →</Link>
          <a href="#" className="px-10 py-4 bg-white border border-amber-200 rounded-full font-semibold tracking-widest uppercase text-sm text-amber-600 hover:border-amber-400 transition-all shadow-sm">Download PDF</a>
        </motion.div>
      </motion.div>
      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2}} className="absolute bottom-8 text-gray-300 text-xs tracking-widest">FORGE3D AGENCY · WORLD KITCHEN COLLECTION</motion.p>
    </div>
  )
}
