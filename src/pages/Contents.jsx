import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { allRegions, getByRegion } from '../data/dishes'

const regionMeta = {
  'Asian':                     { emoji:'🌏', color:'from-red-900 to-orange-900',  accent:'#FF6B35', count:10 },
  'European':                  { emoji:'🌍', color:'from-blue-900 to-indigo-900', accent:'#4A90E2', count:10 },
  'American':                  { emoji:'🌎', color:'from-green-900 to-emerald-900',accent:'#27AE60',count:10 },
  'Middle Eastern & African':  { emoji:'🌙', color:'from-yellow-900 to-amber-900',accent:'#F39C12', count:10 },
  'Desserts':                  { emoji:'🍮', color:'from-pink-900 to-rose-900',    accent:'#E91E8C', count:5  },
  'Beverages':                 { emoji:'🥤', color:'from-teal-900 to-cyan-900',   accent:'#00BCD4', count:5  },
}

export default function Contents() {
  return (
    <div className="min-h-screen pt-0" style={{background:'#1A0F0A'}}>
      {/* Header */}
      <div className="py-16 px-8 text-center border-b border-yellow-900/30">
        <Link to="/" className="text-yellow-600 text-xs tracking-widest uppercase hover:text-yellow-400 transition-colors">← Back to Cover</Link>
        <h1 className="font-serif text-5xl font-black mt-4 mb-2" style={{color:'#F5EDD6'}}>Table of Contents</h1>
        <p className="text-gray-500 text-sm tracking-widest">50 recipes across 6 culinary worlds</p>
      </div>

      {/* Region cards */}
      <div className="max-w-5xl mx-auto px-8 py-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(regionMeta).map(([region, meta], i)=>(
          <motion.div key={region} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:i*0.1}}>
            <Link to={`/region/${encodeURIComponent(region)}`}>
              <div className={`glass rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer bg-gradient-to-br ${meta.color} bg-opacity-30`}
                style={{borderColor:`${meta.accent}30`}}>
                <div className="text-5xl mb-4">{meta.emoji}</div>
                <h3 className="font-serif text-xl font-bold mb-1" style={{color:'#F5EDD6'}}>{region}</h3>
                <p className="text-sm mb-4" style={{color:meta.accent}}>{meta.count} recipes</p>
                <div className="flex flex-wrap gap-2">
                  {getByRegion(region).slice(0,3).map(d=>(
                    <span key={d.id} className="text-xs px-2 py-1 rounded-full" style={{background:`${meta.accent}20`,color:meta.accent}}>{d.name}</span>
                  ))}
                  {meta.count > 3 && <span className="text-xs px-2 py-1 rounded-full text-gray-400" style={{background:'rgba(255,255,255,0.05)'}}>+{meta.count-3} more</span>}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Stats bar */}
      <div className="border-t border-yellow-900/30 py-8 px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-4 gap-4 text-center">
          {[['50','Total Recipes'],['6','World Regions'],['40','Main Dishes'],['10','Sweets & Drinks']].map(([num,label])=>(
            <div key={label}><p className="font-serif text-3xl font-black text-yellow-600">{num}</p><p className="text-gray-500 text-xs tracking-widest uppercase mt-1">{label}</p></div>
          ))}
        </div>
      </div>
    </div>
  )
}
