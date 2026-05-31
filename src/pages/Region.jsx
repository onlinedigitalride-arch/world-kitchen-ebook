import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getByRegion } from '../data/dishes'

const diffColor = { Easy:'#27AE60', Medium:'#F39C12', Hard:'#E74C3C' }

export default function Region() {
  const { name } = useParams()
  const region = decodeURIComponent(name)
  const dishes = getByRegion(region)

  return (
    <div className="min-h-screen" style={{background:'#1A0F0A'}}>
      <div className="py-12 px-8 border-b border-yellow-900/30">
        <Link to="/contents" className="text-yellow-600 text-xs tracking-widest uppercase hover:text-yellow-400 transition-colors">← Contents</Link>
        <h1 className="font-serif text-5xl font-black mt-4 mb-2" style={{color:'#F5EDD6'}}>{region}</h1>
        <p className="text-gray-500">{dishes.length} recipes from this culinary world</p>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
        {dishes.map((dish,i)=>(
          <motion.div key={dish.id} initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}}>
            <Link to={`/recipe/${dish.id}`}>
              <div className="glass rounded-2xl p-5 hover:border-yellow-600/50 hover:scale-102 transition-all duration-300 cursor-pointer h-full">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-4xl">{dish.emoji}</span>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{color:diffColor[dish.difficulty],background:`${diffColor[dish.difficulty]}18`}}>{dish.difficulty}</span>
                </div>
                <h3 className="font-serif text-lg font-bold mb-2" style={{color:'#F5EDD6'}}>{dish.name}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{dish.desc}</p>
                <div className="flex gap-4 text-xs text-gray-500">
                  <span>⏱ {dish.time}</span>
                  <span>👥 Serves {dish.serves}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
