import Navbar from '@/component/Navbar'
import React from 'react'
import Hero from './Hero'
import Info from './Info'
import Gallery from './Gallery'
import About from './About'
import Services from './Services'
import Footer from '@/component/Footer'

const HomePage = () => {
  return (
    <>
    
      <div className="space-y-16">
        <Hero />
        <Info />
        <Gallery />
        <Services />
        <About />
      </div>
     
    </>
  )
}

export default HomePage