"use client";
import React, { useState, useEffect } from "react";
import Styles from "./Navigation.module.css";
import { Home, Phone } from 'lucide-react'
import { Tooltip } from "@mui/material";
import { useRouter } from "next/navigation";

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);
    const router = useRouter();
    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 20;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [scrolled]);

    return (
        <div className={`${Styles.navigationContainer} ${scrolled ? Styles.scrolled : ''}`}>
            <div className={Styles.logoContainer}>
                <div className={Styles.brainWrap} aria-hidden>
                    <img src="/LearnersLogoTransparent.png" className={Styles.brainIcon} />
                </div>
                <div>
                    <h3 className={Styles.logoTitle}>Skill Conquest <span className={Styles.sparkle}>✨</span></h3>
                    <p className={Styles.logoSubtitle}>Educational Assessment</p>
                </div>
            </div>
            <div className={Styles.navActionContainer}>
                <Tooltip title="Home" arrow>
                    <button onClick={() => router.push("/")} style={{ backgroundColor: "#3c91f3ff", color: "white" }} className={Styles.navButton}>
                        <Home size={16} />
                        <span className={Styles.buttonText}>Home</span>
                    </button>
                </Tooltip>
                <Tooltip title="Reach out to us" arrow>
                    <button onClick={() => window.location.href = "tel:+919916933202"} className={`${Styles.navButton} ${Styles.outlined}`}>
                        <Phone size={16} />
                        <span className={Styles.buttonText}>Reach Us</span>
                    </button>
                </Tooltip>
            </div>
        </div>
    )
}

export default Navigation;