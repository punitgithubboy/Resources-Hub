import React, { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import lottieIcon from "../assets/lottieIcon.json";
import { Button } from "./ui/button";
import { SparkleArrowIcon } from "./ui/icons";
import { useAuth } from "../hooks/use-auth";
import { cn } from "../lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "./ui/sheet";
import { Menu, LayoutDashboard, Loader2 } from "lucide-react";

const MAIN_URL = "https://www.findmyorbit.com";
const AUTH_URL = "https://auth.findmyorbit.com"; // adjust if needed, or use main url paths

const Navbar = ({ disableScrollEffect = false }) => {
    const rootRef = useRef(null);
    const { user, isAuthenticated, loading } = useAuth();
    const [isVisible, setIsVisible] = useState(true);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;

        const setVar = () => {
            const h = Math.ceil(el.getBoundingClientRect().height);
            document.documentElement.style.setProperty("--orbit-navbar-height", `${h}px`);
        };

        setVar();

        const ro = new ResizeObserver(() => setVar());
        ro.observe(el);
        window.addEventListener("resize", setVar);

        return () => {
            ro.disconnect();
            window.removeEventListener("resize", setVar);
        };
    }, []);

    useEffect(() => {
        if (disableScrollEffect) return;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 10) {
                setIsVisible(true);
            } else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
                setIsVisible(false);
            } else if (currentScrollY < lastScrollY.current) {
                setIsVisible(true);
            }

            lastScrollY.current = currentScrollY;
        };

        let ticking = false;
        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [disableScrollEffect]);

    // Helper to construct external links
    const ExternalLink = ({ href, className, children }) => (
        <a href={href.startsWith("http") ? href : `${MAIN_URL}${href}`} className={className}>
            {children}
        </a>
    );

    return (
        <div
            ref={rootRef}
            style={
                !isVisible
                    ? { marginBottom: "calc(var(--orbit-navbar-height) * -1)" }
                    : undefined
            }
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out",
                !isVisible && "-translate-y-full pointer-events-none"
            )}
        >
            <nav className="shadow-md flex px-3 sm:px-4 py-2 flex-col justify-center items-center self-stretch rounded-xl border border-[#E1E4EA] bg-white m-4">
                <div className="flex flex-row justify-between items-center self-stretch gap-4 w-full">
                    {/* Logo */}
                    <div className="flex items-center">
                        <ExternalLink href={!loading && isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-3">
                            <div className="flex items-center">
                                <Lottie
                                    className="w-12 h-12"
                                    animationData={lottieIcon}
                                    loop={true}
                                />
                                <div className="text-[#252525] font-montserrat text-3xl font-extralight leading-none tracking-[0.625rem]">
                                    RBIT
                                </div>
                            </div>
                        </ExternalLink>
                    </div>

                    {/* Navigation Links - Desktop */}
                    <div className="hidden lg:flex items-center gap-4 lg:gap-6 xl:gap-10">
                        {isAuthenticated ? (
                            <>
                                <ExternalLink href="/right-fit-matcher" className="flex justify-center items-center gap-1.5 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
                                    <div className="text-[#676E80] text-center font-instrument-sans text-md font-medium leading-[100%] capitalize">
                                        Right Fit Matcher
                                    </div>
                                </ExternalLink>
                                <ExternalLink href="/application-planner" className="flex justify-center items-center gap-1 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
                                    <div className="text-[#676E80] text-center font-instrument-sans text-md font-medium leading-[100%] capitalize">
                                        Application Planner
                                    </div>
                                </ExternalLink>
                                <ExternalLink href="/scholarship-matcher" className="flex justify-center items-center gap-1.5 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
                                    <div className="text-[#676E80] text-center font-instrument-sans text-md font-medium leading-[100%] capitalize">
                                        Scholarships
                                    </div>
                                </ExternalLink>
                                <ExternalLink href="/ai-essay-coach" className="flex justify-center items-center gap-1.5 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
                                    <div className="text-[#676E80] text-center font-instrument-sans text-md font-medium leading-[100%] capitalize">
                                        Essay Coach
                                    </div>
                                </ExternalLink>
                            </>
                        ) : (
                            <>
                                <ExternalLink href="/" className="flex justify-center items-center gap-1 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
                                    <div className="text-[#676E80] text-center font-instrument-sans text-md font-medium leading-[100%] capitalize">
                                        Home
                                    </div>
                                </ExternalLink>
                                <ExternalLink href="/how-it-works" className="flex justify-center items-center gap-1.5 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
                                    <div className="text-[#676E80] text-center font-instrument-sans text-md font-medium leading-[100%] capitalize">
                                        How it works
                                    </div>
                                </ExternalLink>
                                <ExternalLink href="/#products" className="flex justify-center items-center gap-1 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
                                    <div className="text-[#676E80] text-center font-instrument-sans text-md font-medium leading-[100%] capitalize">
                                        Products
                                    </div>
                                </ExternalLink>
                                <ExternalLink href="/pricing" className="flex justify-center items-center gap-1.5 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
                                    <div className="text-[#676E80] text-center font-instrument-sans text-md font-medium leading-[100%] capitalize">
                                        Pricing
                                    </div>
                                </ExternalLink>
                                <ExternalLink href="/contact" className="flex justify-center items-center gap-1.5 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
                                    <div className="text-[#676E80] text-center font-instrument-sans text-md font-medium leading-[100%] capitalize">
                                        Contact
                                    </div>
                                </ExternalLink>
                            </>
                        )}
                    </div>

                    {/* CTA Buttons - Desktop */}
                    <div className="hidden lg:flex justify-end items-center gap-3 sm:gap-4">
                        {loading ? (
                            <>
                                <Button
                                    variant="outline-secondary"
                                    size="sm"
                                    disabled
                                    className="rounded-lg border-[#DCE5ED] shadow-[0_0_0_0.0625rem_rgba(225,228,234,0.60)] opacity-90"
                                >
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin text-[#676E80]" />
                                    <span className="text-[#676E80] text-center font-instrument-sans text-sm font-medium leading-[100%] tracking-[-0.00875rem]">
                                        Log In
                                    </span>
                                </Button>
                                <Button
                                    variant="dark-glow"
                                    size="sm"
                                    disabled
                                    className="rounded-lg bg-neutral-950 text-white opacity-80"
                                >
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin text-white" />
                                    <span className="text-white font-instrument-sans text-sm font-medium leading-[100%] tracking-[-0.00875rem] relative z-10">
                                        Try For Free
                                    </span>
                                </Button>
                            </>
                        ) : isAuthenticated ? (
                            <ExternalLink href="/dashboard">
                                <Button variant="dark-glow" size="sm" className="rounded-lg bg-neutral-950 text-white hover:bg-neutral-800 relative overflow-hidden">
                                    <div className="absolute left-5 -bottom-8 w-24 h-8 bg-white blur-2xl opacity-100" />
                                    <LayoutDashboard className="w-4 h-4 relative z-10 text-white" />
                                    <span className="text-white font-instrument-sans text-sm font-medium leading-[100%] tracking-[-0.00875rem] relative z-10">
                                        Dashboard
                                    </span>
                                </Button>
                            </ExternalLink>
                        ) : (
                            <>
                                <ExternalLink href="/sign-in">
                                    <Button variant="outline-secondary" size="sm" className="rounded-lg border-[#DCE5ED] shadow-[0_0_0_0.0625rem_rgba(225,228,234,0.60)]">
                                        <span className="text-[#676E80] text-center font-instrument-sans text-sm font-medium leading-[100%] tracking-[-0.00875rem]">
                                            Log In
                                        </span>
                                    </Button>
                                </ExternalLink>
                                <ExternalLink href="/sign-up">
                                    <Button variant="dark-glow" size="sm" className="rounded-lg bg-neutral-950 text-white hover:bg-neutral-800 relative overflow-hidden">
                                        <div className="absolute left-5 -bottom-8 w-24 h-8 bg-white blur-2xl opacity-100" />
                                        <SparkleArrowIcon className="w-4 h-4 relative z-10 text-white fill-white" />
                                        <span className="text-white font-instrument-sans text-sm font-medium leading-[100%] tracking-[-0.00875rem] relative z-10">
                                            Try For Free
                                        </span>
                                    </Button>
                                </ExternalLink>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu - Sidebar */}
                    <div className="flex lg:hidden">
                        <Sheet>
                            <a href="https://www.findmyorbit.com/sign-in">
                                <Button variant="ghost" className="text-base font-medium px-6 h-12">
                                    Log in
                                </Button>
                            </a>
                            <a href="https://www.findmyorbit.com/sign-up">
                                <Button variant="dark-glow" className="px-6 h-12">
                                    Try For Free
                                </Button>
                            </a>
                            <SheetTrigger asChild>
                                <Button variant="ghost" className="text-neutral-900 w-12 h-12">
                                    <Menu className="size-6" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-72 sm:w-96 flex flex-col gap-8 p-6">
                                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                                <SheetDescription className="sr-only">Navigation links and actions</SheetDescription>

                                {/* Mobile Logo */}
                                <div className="flex items-center">
                                    <Lottie
                                        className="w-10 h-10"
                                        animationData={lottieIcon}
                                        loop={true}
                                    />
                                    <div className="text-[#252525] font-montserrat text-lg font-extralight leading-none tracking-[0.5rem]">
                                        RBIT
                                    </div>
                                </div>

                                {/* Mobile Links */}
                                <div className="flex flex-col gap-6 mt-4">
                                    {isAuthenticated ? (
                                        <>
                                            <ExternalLink href="/right-fit-matcher" className="text-[#676E80] font-instrument-sans text-lg font-medium hover:text-neutral-900 transition-colors cursor-pointer capitalize">
                                                Right Fit Matcher
                                            </ExternalLink>
                                            <ExternalLink href="/application-planner" className="text-[#676E80] font-instrument-sans text-lg font-medium hover:text-neutral-900 transition-colors cursor-pointer capitalize">
                                                Application Planner
                                            </ExternalLink>
                                            <ExternalLink href="/scholarship-matcher" className="text-[#676E80] font-instrument-sans text-lg font-medium hover:text-neutral-900 transition-colors cursor-pointer capitalize">
                                                Scholarships
                                            </ExternalLink>
                                            <ExternalLink href="/ai-essay-coach" className="text-[#676E80] font-instrument-sans text-lg font-medium hover:text-neutral-900 transition-colors cursor-pointer capitalize">
                                                Essay Coach
                                            </ExternalLink>
                                        </>
                                    ) : (
                                        <>
                                            <ExternalLink href="/" className="text-[#676E80] font-instrument-sans text-lg font-medium hover:text-neutral-900 transition-colors cursor-pointer capitalize">
                                                Home
                                            </ExternalLink>
                                            <ExternalLink href="/how-it-works" className="text-[#676E80] font-instrument-sans text-lg font-medium hover:text-neutral-900 transition-colors cursor-pointer capitalize">
                                                How it works
                                            </ExternalLink>
                                            <ExternalLink href="/#products" className="text-[#676E80] font-instrument-sans text-lg font-medium hover:text-neutral-900 transition-colors cursor-pointer capitalize">
                                                Products
                                            </ExternalLink>
                                            <ExternalLink href="/pricing" className="text-[#676E80] font-instrument-sans text-lg font-medium hover:text-neutral-900 transition-colors cursor-pointer capitalize">
                                                Pricing Plan
                                            </ExternalLink>
                                            <ExternalLink href="/contact" className="text-[#676E80] font-instrument-sans text-lg font-medium hover:text-neutral-900 transition-colors cursor-pointer capitalize">
                                                Contact
                                            </ExternalLink>
                                        </>
                                    )}
                                </div>

                                {/* Mobile CTA Buttons */}
                                <div className="flex flex-col gap-4 mt-auto">
                                    {loading ? (
                                        <>
                                            <Button variant="outline-secondary" className="w-full justify-center rounded-lg border-[#DCE5ED] py-6" disabled>
                                                <Loader2 className="w-5 h-5 mr-2 animate-spin text-[#676E80]" />
                                                <span className="text-[#676E80] font-instrument-sans text-base font-medium">Log In</span>
                                            </Button>
                                            <Button variant="dark-glow" className="w-full justify-center rounded-lg bg-neutral-950 text-white py-6 relative overflow-hidden opacity-80" disabled>
                                                <Loader2 className="w-5 h-5 mr-2 animate-spin text-white" />
                                                <span className="text-white font-instrument-sans text-base font-medium relative z-10">Try For Free</span>
                                            </Button>
                                        </>
                                    ) : isAuthenticated ? (
                                        <ExternalLink href="/dashboard" className="w-full">
                                            <Button variant="dark-glow" className="w-full justify-center rounded-lg bg-neutral-950 text-white hover:bg-neutral-800 py-6 relative overflow-hidden">
                                                <div className="absolute left-5 -bottom-8 w-24 h-8 bg-white blur-2xl opacity-100" />
                                                <LayoutDashboard className="w-5 h-5 relative z-10 text-white mr-2" />
                                                <span className="text-white font-instrument-sans text-base font-medium relative z-10">Dashboard</span>
                                            </Button>
                                        </ExternalLink>
                                    ) : (
                                        <>
                                            <ExternalLink href="/sign-in" className="w-full">
                                                <Button variant="outline-secondary" className="w-full justify-center rounded-lg border-[#DCE5ED] py-6">
                                                    <span className="text-[#676E80] font-instrument-sans text-base font-medium">Log In</span>
                                                </Button>
                                            </ExternalLink>
                                            <ExternalLink href="/sign-up" className="w-full">
                                                <Button variant="dark-glow" className="w-full justify-center rounded-lg bg-neutral-950 text-white hover:bg-neutral-800 py-6 relative overflow-hidden">
                                                    <div className="absolute left-5 -bottom-8 w-24 h-8 bg-white blur-2xl opacity-100" />
                                                    <SparkleArrowIcon className="w-5 h-5 relative z-10 text-white fill-white mr-2" />
                                                    <span className="text-white font-instrument-sans text-base font-medium relative z-10">Try For Free</span>
                                                </Button>
                                            </ExternalLink>
                                        </>
                                    )}
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
