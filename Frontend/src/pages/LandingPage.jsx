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
        <div className="relative w-full overflow-hidden bg-[#fafafa]">
            {/* Finta-style subtle background gradient + noise/dots */}
            <div className="absolute inset-0 z-0 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60"></div>
            <div className="absolute inset-0 z-0 h-[100vh] w-full bg-gradient-to-b from-neutral-100/80 to-transparent"></div>

            <div className="relative z-10 w-full">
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
        </div>
    )
}
