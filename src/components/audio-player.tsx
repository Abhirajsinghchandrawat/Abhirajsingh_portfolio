"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Music } from "lucide-react";
import { cn } from "@/lib/utils";

export function AudioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Initialize audio
        const audio = new Audio("/audio/bgm.mp3");
        audio.loop = true;
        audio.volume = 0; // Start at 0 for fade-in
        audioRef.current = audio;

        const handleInteraction = () => {
            if (!hasInteracted) {
                setHasInteracted(true);
                playAudio();
            }
        };

        // Add event listeners for first interaction
        window.addEventListener("click", handleInteraction);
        window.addEventListener("keydown", handleInteraction);
        window.addEventListener("scroll", handleInteraction);

        return () => {
            window.removeEventListener("click", handleInteraction);
            window.removeEventListener("keydown", handleInteraction);
            window.removeEventListener("scroll", handleInteraction);
            audio.pause();
            audio.src = "";
        };
    }, [hasInteracted]);

    const playAudio = async () => {
        if (!audioRef.current) return;

        try {
            await audioRef.current.play();
            setIsPlaying(true);
            fadeIn();
        } catch (error) {
            console.log("Audio play failed (likely browser policy):", error);
        }
    };

    const fadeIn = () => {
        if (!audioRef.current) return;

        let vol = 0;
        const interval = setInterval(() => {
            if (vol < 0.1) {
                vol += 0.005;
                if (audioRef.current) audioRef.current.volume = vol;
            } else {
                clearInterval(interval);
            }
        }, 50); // 50ms * 20 steps = 1s approx fade in
    };

    const togglePlay = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed bottom-6 right-6 z-50"
        >
            <button
                onClick={togglePlay}
                className={cn(
                    "relative group flex items-center justify-center w-12 h-12 rounded-full bg-background/80 backdrop-blur-md border border-white/10 shadow-lg transition-all duration-300 hover:scale-110",
                    isPlaying && "border-primary/50 shadow-[0_0_15px_rgba(79,70,229,0.3)]"
                )}
                aria-label={isPlaying ? "Pause music" : "Play music"}
            >
                {/* Neon Glow Effect */}
                <div className={cn(
                    "absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-primary/20 to-accent/20 blur-md",
                    isPlaying && "opacity-100 animate-pulse"
                )} />

                <div className="relative z-10 text-foreground/80 group-hover:text-primary transition-colors">
                    <AnimatePresence mode="wait">
                        {isPlaying ? (
                            <motion.div
                                key="playing"
                                initial={{ scale: 0, rotate: -90 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, rotate: 90 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Volume2 className="w-5 h-5" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="paused"
                                initial={{ scale: 0, rotate: 90 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, rotate: -90 }}
                                transition={{ duration: 0.2 }}
                            >
                                {hasInteracted ? <VolumeX className="w-5 h-5" /> : <Music className="w-5 h-5" />}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Visualizer Bars (Decorative) */}
                {isPlaying && (
                    <div className="absolute -top-1 -right-1 flex gap-0.5 h-3 items-end">
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                animate={{ height: [4, 12, 4] }}
                                transition={{
                                    duration: 0.8,
                                    repeat: Infinity,
                                    delay: i * 0.2,
                                    ease: "easeInOut"
                                }}
                                className="w-1 bg-primary rounded-full"
                            />
                        ))}
                    </div>
                )}
            </button>
        </motion.div>
    );
}
