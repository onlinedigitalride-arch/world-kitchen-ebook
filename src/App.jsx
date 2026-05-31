import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
const Cover    = lazy(() => import('./pages/Cover'))
const Contents = lazy(() => import('./pages/Contents'))
const Region   = lazy(() => import('./pages/Region'))
const Recipe   = lazy(() => import('./pages/Recipe'))

export default function App() {
  return (
    <div className="min-h-screen bg-[#1A0F0A]">
      <Suspense fallback={<div className="fixed inset-0 flex items-center justify-center bg-[#1A0F0A]"><div className="w-12 h-12 border-2 border-yellow-600 border-t-transparent rounded-full animate-spin"/></div>}>
        <Routes>
          <Route path="/"             element={<Cover />} />
          <Route path="/contents"     element={<Contents />} />
          <Route path="/region/:name" element={<Region />} />
          <Route path="/recipe/:id"   element={<Recipe />} />
        </Routes>
      </Suspense>
    </div>
  )
}
