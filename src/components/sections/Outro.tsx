"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Outro() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

    return (
        <section
            ref={containerRef}
            className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-background"
        >
            {/* Dynamic Background */}
            <div className="absolute inset-0 w-full h-full">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 animate-gradient-xy opacity-50" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-background via-background/80 to-background" />
            </div>

            {/* Animated Particles/Shapes */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-primary/10 blur-xl"
                    style={{
                        width: Math.random() * 300 + 50,
                        height: Math.random() * 300 + 50,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        x: [0, Math.random() * 100 - 50],
                        y: [0, Math.random() * 100 - 50],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Quote Content */}
            <motion.div style={{ y, opacity }} className="relative z-10 text-center px-4">
                <h2 className="text-5xl md:text-8xl lg:text-9xl font-bold font-heading tracking-tighter mb-6">
                    <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary animate-text-shimmer bg-[length:200%_auto]">
                        Go big.
                    </span>
                    <br />
                    <span className="inline-block text-foreground">
                        Move quick.
                    </span>
                </h2>
            </motion.div>
        </section>
    );
}
