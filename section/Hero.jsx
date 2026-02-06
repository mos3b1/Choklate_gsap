"use client"
import HeroChocolates from "./HeroChocolates";
import FlavorCards from "./FlavorCards";
import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

function Hero() {
    const [activeFlavor, setActiveFlavor] = useState(null);
    const container = useRef();

    // Store refs for chocolates and cards
    const chocoRefs = useRef({});
    const cardRefs = useRef({});

    // Helper functions to set refs
    const setChocoRef = (key, el) => {
        if (el) chocoRefs.current[key] = el;
    };

    const setCardRef = (key, el) => {
        if (el) cardRefs.current[key] = el;
    };

    useGSAP(() => {
        const flavors = ['caramel', 'cocoa', 'orange', 'almond'];

        const validPairs = flavors.map(flavor => ({
            flavor,
            choco: chocoRefs.current[flavor],
            card: cardRefs.current[flavor]
        })).filter(pair => pair.choco && pair.card);

        if (validPairs.length === 0) {
            console.warn('No valid chocolate-card pairs found');
            return;
        }

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: container.current,
                start: "top top",
                end: "74% center",
                scrub: 1,

            },
        });

        validPairs.forEach(({ choco, card }) => {
            tl.to(
                choco,
                {
                    x: () => {
                        const c = choco.getBoundingClientRect();
                        const t = card.getBoundingClientRect();
                        return t.left + t.width / 2 - (c.left + c.width / 2);
                    },
                    y: () => {
                        const c = choco.getBoundingClientRect();
                        const t = card.getBoundingClientRect();
                        return t.top + t.height / 2 - (c.top + c.height * 0.68);
                    },
                    scale: 0.6,
                    ease: "none",
                },
                0
            );
        });

        // Cleanup
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, { scope: container, dependencies: [] });

    return (
        <section ref={container} className="choco-section inner-container">
            <HeroChocolates
                activeFlavor={activeFlavor}
                setChocoRef={setChocoRef}
                setActiveFlavor={setActiveFlavor}
            />
            <FlavorCards
                setActiveFlavor={setActiveFlavor}
                setCardRef={setCardRef}
            />
        </section>
    );
}

export default Hero;