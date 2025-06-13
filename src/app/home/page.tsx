import Navbar from '@/component/Navbar'
import React from 'react'
// import Hero from '../(homepage)/Hero'
import Info from '../(homepage)/Info'
import Gallery from '../(homepage)/Gallery'
import About from '../(homepage)/About'
import Services from '../(homepage)/Services'
import Footer from '@/component/Footer'
import HomeNavbar from '@/component/HomeNav'
import LandDesign from '../(homepage)/LandDesign'
import Hero from '../(homepage)/Hero'

const HomePage = () => {
  return (
    <>
            <HomeNavbar />
      <div className="space-y-16">
        <Hero />
        <Info />
        <LandDesign/>
        <Gallery />
        <Services />
        <About />
      </div>
     
    </>
  )
}

export default HomePage