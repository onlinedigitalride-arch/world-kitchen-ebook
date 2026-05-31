import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getDishById, dishes } from '../data/dishes'

const diffColor = { Easy:'#27AE60', Medium:'#F39C12', Hard:'#E74C3C' }

export default function Recipe() {
  const { id } = useParams()
  const dish = getDishById(id)
  const [checkedSteps, setCheckedSteps] = useState([])
  const [checkedIngredients, setCheckedIngredients] = useState([])

  if (!dish) return <div className="pt-24 text-center text-gray-400">Recipe not found</div>

  const toggleStep = (i) => setCheckedSteps(prev => prev.includes(i) ? prev.filter(x=>x!==i) : [...prev,i])
  const toggleIngredient = (i) => setCheckedIngredients(prev => prev.includes(i) ? prev.filter(x=>x!==i) : [...prev,i])

  const nextDish = dishes.find(d=>d.id===dish.id+1)
  const prevDish = dishes.find(d=>d.id===dish.id-1)

  return (
    <div className="min-h-screen" style={{background:'#1A0F0A'}}>
      {/* Header */}
      <div className="py-10 px-8 border-b border-yellow-900/30 max-w-4xl mx-auto">
        <Link to={`/region/${encodeURIComponent(dish.region)}`} className="text-yellow-600 text-xs tracking-widest uppercase hover:text-yellow-400 transition-colors">← {dish.region}</Link>

        <div className="flex items-start justify-between mt-5 mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-5xl">{dish.emoji}</span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{color:diffColor[dish.difficulty],background:`${diffColor[dish.difficulty]}18`}}>{dish.difficulty}</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-black" style={{color:'#F5EDD6'}}>{dish.name}</h1>
          </div>
        </div>

        <p className="text-gray-300 text-lg font-light leading-relaxed max-w-2xl mb-6">{dish.desc}</p>
        <div className="flex gap-6 text-sm text-gray-400">
          <span className="flex items-center gap-2">⏱ <strong className="text-yellow-400">{dish.time}</strong></span>
          <span className="flex items-center gap-2">👥 Serves <strong className="text-yellow-400">{dish.serves}</strong></span>
          <span className="flex items-center gap-2">📍 <strong className="text-yellow-400">{dish.region}</strong></span>
        </div>
      </div>

      {/* Body — two-column layout */}
      <div className="max-w-4xl mx-auto px-8 py-10 grid md:grid-cols-2 gap-10 pb-20">
        {/* Ingredients */}
        <motion.div initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:0.2}}>
          <h2 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2" style={{color:'#C9962A'}}>
            <span>🧺</span> Ingredients
          </h2>
          <ul className="space-y-3">
            {dish.ingredients.map((ing,i)=>(
              <li key={i} onClick={()=>toggleIngredient(i)} className={`flex items-start gap-3 cursor-pointer group transition-all ${checkedIngredients.includes(i)?'opacity-40':''}`}>
                <div className={`mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all ${checkedIngredients.includes(i)?'bg-yellow-600 border-yellow-600':'border-gray-600 group-hover:border-yellow-600'}`}>
                  {checkedIngredients.includes(i)&&<span className="text-black text-xs font-bold">✓</span>}
                </div>
                <span className={`text-sm leading-relaxed ${checkedIngredients.includes(i)?'line-through text-gray-500':'text-gray-200'}`}>{ing}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Method */}
        <motion.div initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:0.3}}>
          <h2 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2" style={{color:'#C9962A'}}>
            <span>📋</span> Method
          </h2>
          <ol className="space-y-4">
            {dish.steps.map((step,i)=>(
              <li key={i} onClick={()=>toggleStep(i)} className={`flex gap-4 cursor-pointer group transition-all ${checkedSteps.includes(i)?'opacity-40':''}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold transition-all ${checkedSteps.includes(i)?'bg-yellow-600 text-black':'border-2 border-gray-600 text-gray-400 group-hover:border-yellow-600 group-hover:text-yellow-400'}`}>{checkedSteps.includes(i)?'✓':i+1}</div>
                <p className={`text-sm leading-relaxed pt-1 ${checkedSteps.includes(i)?'line-through text-gray-500':'text-gray-200'}`}>{step}</p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>

      {/* Chef Tip + Pairing */}
      <div className="max-w-4xl mx-auto px-8 pb-12 grid md:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6" style={{borderColor:'rgba(201,150,42,0.3)'}}>
          <h3 className="font-serif text-lg font-bold mb-3 text-yellow-400">👨‍🍳 Chef's Tip</h3>
          <p className="text-gray-300 text-sm leading-relaxed italic">"{dish.tip}"</p>
        </div>
        <div className="glass rounded-2xl p-6" style={{borderColor:'rgba(201,150,42,0.3)'}}>
          <h3 className="font-serif text-lg font-bold mb-3 text-yellow-400">🍷 Pairing</h3>
          <p className="text-gray-300 text-sm leading-relaxed">{dish.pairing}</p>
        </div>
      </div>

      {/* Prev / Next navigation */}
      <div className="max-w-4xl mx-auto px-8 pb-20 flex justify-between">
        {prevDish ? (
          <Link to={`/recipe/${prevDish.id}`} className="glass rounded-xl px-5 py-3 hover:border-yellow-600 transition-all text-left max-w-xs">
            <p className="text-yellow-600 text-xs mb-1">← Previous</p>
            <p className="text-sm font-semibold" style={{color:'#F5EDD6'}}>{prevDish.emoji} {prevDish.name}</p>
          </Link>
        ) : <div/>}
        {nextDish ? (
          <Link to={`/recipe/${nextDish.id}`} className="glass rounded-xl px-5 py-3 hover:border-yellow-600 transition-all text-right max-w-xs">
            <p className="text-yellow-600 text-xs mb-1">Next →</p>
            <p className="text-sm font-semibold" style={{color:'#F5EDD6'}}>{nextDish.emoji} {nextDish.name}</p>
          </Link>
        ) : <div/>}
      </div>
    </div>
  )
}
