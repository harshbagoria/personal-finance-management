import React from 'react'
import Navbar from '../Component/Navbar'

const Landing = () => {
  return (
    <div>
      <Navbar/>
       
      <section className="text-center py-20 bg-blue-50">
        <h1 className="text-4xl font-bold">
          Personal Finance Management System
        </h1>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Track income, expenses, budgets and gain financial insights
          with real-time analytics.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded">
          Get Started
        </button>
      </section>
    </div>
  )
}

export default Landing
