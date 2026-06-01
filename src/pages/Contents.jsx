import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getByRegion } from '../data/dishes'

const regionMeta = {
  'Asian':                     { emoji:'🌏', bg:'#FFF3E0', accent:'#E65100', border:'#FFB74D' },
  'European':                  { emoji:'🌍', bg:'#E3F2FD', accent:'#1565C0', border:'#90CAF9' },
  'American':                  { emoji:'🌎', bg:'#E8F5E9', accent:'#2E7D32', border:'#81C784' },
  'Middle Eastern & African':  { emoji:'🌙', bg:'#FFF8E1', accent:'#F57F17', border:'#FFD54F' },
  'Desserts':                  { emoji:'🍮', bg:'#FCE4EC', accent:'#C62828', border:'#F48FB1' },
  'Beverages':                 { emoji:'🥤', bg:'#E0F7FA', accent:'#00695C', border:'#80CBC4' },
}

export default function Contents() {
  return (
    <div className="min-h-screen bg-[#FFFDF7]">
      <div className="py-16 px-8 text-center border-b border-amber-100">
        <Link to="/" className="text-amber-600 text-xs tracking-widest uppercase hover:text-amber-500 transition-colors">← Back to Cover</Link>
        <h1 className="font-serif text-5xl font-black mt-4 mb-2 text-gray-900">Table of Contents</h1>
        <p className="text-gray-400 text-sm tracking-widest">50 recipes across 6 culinary worlds</p>
      </div>
      <div className="max-w-5xl mx-auto px-8 py-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(regionMeta).map(([region, meta], i)=>(
          <motion.div key={region} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:i*0.1}}>
            <Link to={`/region/${encodeURIComponent(region)}`}>
              <div className="rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer border-2 hover:shadow-lg"
                style={{background:meta.bg,borderColor:meta.border}}>
                <div className="text-5xl mb-4">{meta.emoji}</div>
                <h3 className="font-serif text-xl font-bold mb-1 text-gray-900">{region}</h3>
                <p className="text-sm mb-4 font-medium" style={{color:meta.accent}}>{getByRegion(region).length} recipes</p>
                <div className="flex flex-wrap gap-2">
                  {getByRegion(region).slice(0,3).map(d=>(
                    <span key={d.id} className="text-xs px-2 py-1 rounded-full bg-white/70 font-medium" style={{color:meta.accent}}>{d.name}</span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="border-t border-amber-100 py-8 px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-4 gap-4 text-center">
          {[['50','Total Recipes'],['6','World Regions'],['40','Main Dishes'],['10','Sweets & Drinks']].map(([num,label])=>(
            <div key={label}><p className="font-serif text-3xl font-black text-amber-600">{num}</p><p className="text-gray-400 text-xs tracking-widest uppercase mt-1">{label}</p></div>
          ))}
        </div>
      </div>
    </div>
  )
}
