import Navbar from '@/component/Navbar'
import React from 'react'
import Hero from './Hero'
import Info from './Info'
import Gallery from './Gallery'
import About from './About'
import Services from './Services'
import Footer from '@/component/Footer'
import HomeNavbar from '@/component/HomeNav'
import LandDesign from './LandDesign'

const HomePage = () => {
  return (
    <>
            <HomeNavbar />
      <div className="space-y-16">
        <Hero />
        <Info />
        <Gallery />
        <LandDesign/>
        <Services />
        <About />
      </div>
     
    </>
  )
}

export default HomePage