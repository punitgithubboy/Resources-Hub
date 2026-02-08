import React from "react";
import Lottie from "lottie-react";
import lottieIcon from "../assets/lottieIcon.json";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faLinkedin, faFacebook, faXTwitter } from '@fortawesome/free-brands-svg-icons';

const Footer = ({ bgClassName = "bg-gradient-to-b from-[#FFFFFF] to-[#7E52E9]" }) => {
    const socials = [
        {
            label: "Instagram",
            href: "https://www.instagram.com/findmyorbit",
            icon: <FontAwesomeIcon icon={faInstagram} className="h-5 w-5 fill-none stroke-[1.75]" aria-hidden="true" />,
        },
        {
            label: "LinkedIn",
            href: "https://www.linkedin.com/company/findmyorbit",
            icon: <FontAwesomeIcon icon={faLinkedin} className="h-5 w-5 fill-none stroke-[1.75]" aria-hidden="true" />,
        },
        {
            label: "X",
            href: "https://x.com/findmyorbit",
            icon: <FontAwesomeIcon icon={faXTwitter} className="h-5 w-5 fill-none stroke-[1.75]" aria-hidden="true" />,
        },
        {
            label: "Facebook",
            href: "https://www.facebook.com/findmyorbit",
            icon: <FontAwesomeIcon icon={faFacebook} className="h-5 w-5 fill-none stroke-[1.75]" aria-hidden="true" />,
        },
    ];

    // Helper for external links
    const ExternalLink = ({ href, className, children }) => (
        <a href={href.startsWith("http") ? href : `https://www.findmyorbit.com${href}`} className={className}>
            {children}
        </a>
    );

    return (
        <footer id="footer" className={`w-full ${bgClassName} px-4 sm:px-8 lg:px-20 pt-16 pb-8`}>
            <div className="max-w-screen-2xl mx-auto">
                <div className="flex flex-col gap-16">
                    {/* Main Content */}
                    <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
                        {/* Brand Section */}
                        <div className="flex flex-col items-start gap-4 w-full lg:max-w-xs">
                            {/* Logo */}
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

                            {/* Company Info */}
                            <div className="flex flex-col items-start gap-3">
                                <p className="text-[#1A1A1A] font-instrument-sans text-base leading-[150%]">
                                    AI College Application Guide
                                </p>
                                <p className="text-[#1A1A1A] font-instrument-sans text-base leading-[150%]">
                                    Orbit AI Technologies Inc.
                                </p>
                            </div>

                            {/* Social Icons */}
                            <div className="flex items-center gap-3">
                                {socials.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        aria-label={item.label}
                                        title={item.label}
                                        className="group inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#262626] shadow-sm ring-1 ring-black/10 transition duration-200 hover:bg-[#262626] hover:text-white hover:shadow-md hover:ring-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E52E9] focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-95"
                                    >
                                        <span className="[&>svg]:transition-transform [&>svg]:duration-200 group-hover:[&>svg]:scale-110">
                                            {item.icon}
                                        </span>
                                        <span className="sr-only">{item.label}</span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Link Blocks */}
                        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-8 flex-1 w-full">
                            {/* Product */}
                            <div className="flex flex-col items-start gap-4 flex-1">
                                <h3 className="text-black font-instrument-sans text-xl font-medium leading-[140%]">
                                    Product
                                </h3>
                                <div className="flex flex-col items-start gap-3 w-full">
                                    <ExternalLink
                                        href="/right-fit-matcher"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Right Fit Match
                                    </ExternalLink>
                                    <ExternalLink
                                        href="/ai-essay-coach"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        AI Essay Coach
                                    </ExternalLink>
                                    <a
                                        href="https://joinjuno.com/p/orbit?grow=orbitais"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Financial Aid
                                    </a>
                                    <ExternalLink
                                        href="/application-planner"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Application Planner
                                    </ExternalLink>
                                    <ExternalLink
                                        href="/scholarship-matcher"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Scholarship Matcher
                                    </ExternalLink>
                                    <a
                                        href="https://agenticcounselor.findmyorbit.com/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        AI Counselor: Solvi
                                    </a>
                                </div>
                            </div>

                            {/* Company */}
                            <div className="flex flex-col items-start gap-4 flex-1">
                                <h3 className="text-black font-instrument-sans text-xl font-medium leading-[140%]">
                                    Company
                                </h3>
                                <div className="flex flex-col items-start gap-3 w-full">
                                    <ExternalLink
                                        href="/about"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        About Us
                                    </ExternalLink>
                                    <ExternalLink
                                        href="/blog"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Blog
                                    </ExternalLink>
                                    <ExternalLink
                                        href="/contact"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Contact us
                                    </ExternalLink>
                                    <ExternalLink
                                        href="/pricing"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Pricing
                                    </ExternalLink>
                                    <ExternalLink
                                        href="/data-security"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Data Security
                                    </ExternalLink>
                                </div>
                            </div>

                            {/* Community */}
                            <div className="flex flex-col items-start gap-4 flex-1">
                                <h3 className="text-black font-instrument-sans text-xl font-medium leading-[140%]">
                                    Community
                                </h3>
                                <div className="flex flex-col items-start gap-3 w-full">
                                    <ExternalLink
                                        href="/referral"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Referral
                                    </ExternalLink>
                                    <ExternalLink
                                        href="/equitable-education"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Equitable Education
                                    </ExternalLink>
                                    <a
                                        href="https://chat.whatsapp.com/EfucVg1ZX1z9TLobM7YCji"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                                    >
                                        Join Community
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Content */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="flex flex-wrap items-center gap-8">
                            <ExternalLink
                                href="/terms"
                                className="text-[#E0E0E0] font-instrument-sans text-base leading-[150%] hover:text-white transition-colors"
                            >
                                Terms of Service
                            </ExternalLink>
                            <ExternalLink
                                href="/privacy"
                                className="text-[#E0E0E0] font-instrument-sans text-base leading-[150%] hover:text-white transition-colors"
                            >
                                Privacy Policy
                            </ExternalLink>
                            <ExternalLink
                                href="/refund"
                                className="text-[#E0E0E0] font-instrument-sans text-base leading-[150%] hover:text-white transition-colors"
                            >
                                Refund
                            </ExternalLink>
                        </div>
                        <p className="text-[#E0E0E0] font-instrument-sans text-sm leading-[150%]">
                            © 2025 Orbit. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
