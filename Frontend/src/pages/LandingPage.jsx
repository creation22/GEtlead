import React from "react";
import NavbarComponent from '../component/Navbar'
import Home from '../component/Home'
import Working from '../component/Working'
import Features from '../component/Features'
import Testimonials from '../component/Testimonials'
import Pricing from '../component/Pricing'
import FAQ from '../component/FAQ'
import BottomCTA from '../component/BottomCTA'
import Footer from '../component/Footer'

export default function LandingPage() {
    return (
        <div className="relative w-full overflow-hidden">
            <NavbarComponent />
            <Home />
            <Working />
            <Features />
            <Testimonials />
            <Pricing />
            <FAQ />
            <BottomCTA />
            <Footer />
        </div>
    )
}
