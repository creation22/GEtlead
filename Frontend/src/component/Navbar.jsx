import React, { useState } from "react";
import {
    Navbar,
    NavBody,
    NavItems,
    MobileNav,
    MobileNavHeader,
    MobileNavMenu,
    MobileNavToggle,
    NavbarLogo,
    NavbarButton,
} from "@/components/ui/resizable-navbar";

const navItems = [
    { name: "Features", link: "#features" },
    { name: "How it works", link: "#how-it-works" },
    { name: "Testimonials", link: "#testimonials" },
    { name: "Pricing", link: "#pricing" },
    { name: "FAQ", link: "#faq" },
];

const buttons = [
    { text: "Login", href: "/login", variant: "ghost" },
    { text: "Get Started", href: "/signup", variant: "solid" },
];

export default function NavbarComponent() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative w-full z-[100]">
            <Navbar>

                {/* Desktop Version */}
                <NavBody>
                    <NavbarLogo />
                    <NavItems items={navItems} onItemClick={() => setIsOpen(false)} />
                    <div className="flex items-center gap-2">
                        {buttons.map((btn, idx) => (
                            <NavbarButton key={idx} href={btn.href} variant={btn.variant}>
                                {btn.text}
                            </NavbarButton>
                        ))}
                    </div>
                </NavBody>

                {/* Mobile Version */}
                <MobileNav>
                    <MobileNavHeader>
                        <NavbarLogo />
                        <MobileNavToggle isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
                    </MobileNavHeader>
                    <MobileNavMenu isOpen={isOpen} onClose={() => setIsOpen(false)}>
                        <div className="flex flex-col gap-4 w-full">
                            {navItems.map((item, idx) => (
                                <a
                                    key={idx}
                                    href={item.link}
                                    onClick={() => setIsOpen(false)}
                                    className="text-base font-semibold text-neutral-600 hover:text-black py-2"
                                >
                                    {item.name}
                                </a>
                            ))}
                            <div className="h-px bg-neutral-200 my-2 w-full" />
                            <div className="flex flex-col gap-3 w-full">
                                {buttons.map((btn, idx) => (
                                    <NavbarButton key={idx} href={btn.href} variant={btn.variant} className="w-full justify-center">
                                        {btn.text}
                                    </NavbarButton>
                                ))}
                            </div>
                        </div>
                    </MobileNavMenu>
                </MobileNav>

            </Navbar>
        </div>
    );
}
