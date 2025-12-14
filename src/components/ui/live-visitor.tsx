"use client";

import { cn } from "@/lib/utils";
import { useState, useEffect, useRef } from 'react';
// Removing unused imports if any, but keeping react imports. 
// Note: motion is not used in the original code logic for these specific animations (it uses CSS transitions and requestAnimationFrame), 
// but I will keep imports if I need them later. The user provided code uses standard React hooks and standard CSS principles.

const AVATARS: string[] = [
    "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Woman%20Technologist.png",
    "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Man%20Student.png",
    "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Man%20Mechanic.png",
    "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Woman%20Student.png",
    "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Woman%20Teacher.png",
    "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Woman%20Technologist.png",
    "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Person%20With%20Blond%20Hair.png"
];

const AVATAR_COLORS: string[] = ['#dbeafe', '#dcfce7', '#fce7f3', '#ffedd5', '#f3f4f6'];

interface AvatarConfig {
    displayLimit: number;
    showPlus: boolean;
}

interface DigitPlaceProps {
    place: number;
    value: number;
}

const LiveVisitorCounter = ({ className }: { className?: string }) => {
    const [visitorCount, setVisitorCount] = useState<number>(135);
    const [avatarConfig, setAvatarConfig] = useState<AvatarConfig>({ displayLimit: 3, showPlus: false });

    useEffect(() => {
        const baseVisitors = 135;
        const baseAvatars = 5;
        const visitorsAboveBase = visitorCount - baseVisitors;
        const additionalAvatars = Math.floor(visitorsAboveBase / 3);
        const calculatedLimit = baseAvatars + additionalAvatars;
        const displayLimit = Math.max(1, Math.min(calculatedLimit, 5));
        const showPlus = calculatedLimit > 5;

        setAvatarConfig({ displayLimit, showPlus });
    }, [visitorCount]);

    useEffect(() => {
        const interval = setInterval(() => {
            setVisitorCount(prev => {
                const change = Math.floor(Math.random() * 11) - 5;
                const newCount = prev + change;
                return Math.max(105, Math.min(140, newCount));
            });
        }, 1660);

        return () => clearInterval(interval);
    }, []);

    const DigitPlace: React.FC<DigitPlaceProps> = ({ place, value }) => {
        const [offset, setOffset] = useState<number>(0);
        const targetRef = useRef<number>(0);
        const currentRef = useRef<number>(0);

        useEffect(() => {
            const valueRoundedToPlace = Math.floor(value / place);
            targetRef.current = valueRoundedToPlace % 10;

            // Smooth transition using requestAnimationFrame
            let animationFrame: number;
            const animate = () => {
                const diff = targetRef.current - currentRef.current;
                if (Math.abs(diff) > 0.01) {
                    currentRef.current += diff * 0.15; // Smooth easing
                    setOffset(currentRef.current);
                    animationFrame = requestAnimationFrame(animate);
                } else {
                    currentRef.current = targetRef.current;
                    setOffset(targetRef.current);
                }
            };

            animationFrame = requestAnimationFrame(animate);
            return () => cancelAnimationFrame(animationFrame);
        }, [value, place]);

        const shouldDisplay = value >= place;

        if (!shouldDisplay) return null;

        return (
            <div className="relative h-8 w-5 overflow-hidden">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
                    let digitOffset = (10 + num - offset) % 10;
                    let translateY = digitOffset * 32; // adjusted for h-8 (32px)

                    if (digitOffset > 5) {
                        translateY -= 10 * 32;
                    }

                    return (
                        <span
                            key={num}
                            className="absolute left-0 w-full text-center font-mono text-xl font-bold leading-8"
                            style={{
                                transform: `translateY(${translateY}px)`,
                                transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)' // overshoot easing
                            }}
                        >
                            {num}
                        </span>
                    );
                })}
            </div>
        );
    };

    const visibleAvatars = AVATARS.slice(0, avatarConfig.displayLimit);

    return (
        <div className={cn(
            "flex flex-col gap-3 p-4 bg-background/60 backdrop-blur-md border border-border/50 rounded-2xl shadow-lg w-fit transition-all hover:bg-background/80 hover:scale-105 duration-300",
            className
        )}>
            <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Live Visitors</span>
                <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
            </div>

            <div className="flex items-center justify-between gap-6">
                <div className="flex items-center gap-0.5 px-2 py-1 bg-muted/50 rounded-lg border border-border/50 shadow-inner">
                    {[10000, 1000, 100, 10, 1].map(place => (
                        <DigitPlace key={place} place={place} value={visitorCount} />
                    ))}
                </div>

                <div className="flex -space-x-3 rtl:space-x-reverse">
                    {visibleAvatars.map((url, index) => (
                        <div
                            key={index}
                            className={cn(
                                "relative w-8 h-8 rounded-full border-2 border-background overflow-hidden shadow-sm transition-all duration-500",
                                // Simple animations for entering could be added here if needed, keeping it clean for now
                                "animate-in fade-in zoom-in slide-in-from-right-4"
                            )}
                            style={{
                                zIndex: 10 + index,
                                backgroundColor: AVATAR_COLORS[index % AVATAR_COLORS.length],
                                animationDelay: `${index * 100}ms`
                            }}
                        >
                            <img src={url} alt={`Visitor ${index}`} className="w-full h-full object-cover" />
                        </div>
                    ))}
                    {avatarConfig.showPlus && (
                        <div className="relative w-8 h-8 flex items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-bold text-muted-foreground z-20 animate-in fade-in zoom-in">
                            +
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LiveVisitorCounter;
