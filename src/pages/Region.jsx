import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getByRegion } from '../data/dishes'
const diffColor = { Easy:'#2E7D32', Medium:'#E65100', Hard:'#C62828' }
const diffBg    = { Easy:'#E8F5E9', Medium:'#FFF3E0', Hard:'#FCE4EC' }

export default function Region() {
  const { name } = useParams()
  const region = decodeURIComponent(name)
  const dishes = getByRegion(region)
  return (
    <div className="min-h-screen bg-[#FFFDF7]">
      <div className="py-12 px-8 border-b border-amber-100">
        <Link to="/contents" className="text-amber-600 text-xs tracking-widest uppercase hover:text-amber-500 transition-colors">← Contents</Link>
        <h1 className="font-serif text-5xl font-black mt-4 mb-2 text-gray-900">{region}</h1>
        <p className="text-gray-400">{dishes.length} recipes from this culinary world</p>
      </div>
      <div className="max-w-6xl mx-auto px-8 py-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
        {dishes.map((dish,i)=>(
          <motion.div key={dish.id} initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}}>
            <Link to={`/recipe/${dish.id}`}>
              <div className="bg-white rounded-2xl p-5 hover:shadow-xl hover:shadow-amber-50 transition-all duration-300 cursor-pointer border border-gray-100 h-full">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-4xl">{dish.emoji}</span>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{color:diffColor[dish.difficulty],background:diffBg[dish.difficulty]}}>{dish.difficulty}</span>
                </div>
                <h3 className="font-serif text-lg font-bold mb-2 text-gray-900">{dish.name}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{dish.desc}</p>
                <div className="flex gap-4 text-xs text-gray-400">
                  <span>⏱ {dish.time}</span><span>👥 Serves {dish.serves}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
