"use client";

import { motion } from "framer-motion";
import { User, GraduationCap, Briefcase, Award } from "lucide-react";
import Image from "next/image";

const timeline = [
    {
        year: "2021 - 2025",
        title: "B.Tech CSE (AI)",
        place: "Parul University",
        icon: GraduationCap,
        description: "Specializing in Artificial Intelligence and Data Science.",
    },
    {
        year: "2024",
        title: "McKinsey Accelerate Program",
        place: "Selected Candidate",
        icon: Award,
        description: "Honed problem-solving and leadership skills.",
    },
    {
        year: "2023",
        title: "National Case Competition Winner",
        place: "Muthoot Group",
        icon: Award,
        description: "Demonstrated strategic thinking and business acumen.",
    },
];

export function About() {
    return (
        <section id="about" className="py-20 md:py-32 relative overflow-hidden">
            <div className="container px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
                        About <span className="text-primary">Me</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        My journey from code to strategy.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Image / Bio */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="aspect-square rounded-2xl overflow-hidden bg-muted relative group">
                            <Image
                                src="/profile.jpg"
                                alt="Abhiraj Singh Chandrawat"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>

                        <div className="mt-8 space-y-4 text-lg text-muted-foreground">
                            <p>
                                I'm a Data Analyst and Product Thinker with a knack for turning complex datasets into actionable insights.
                            </p>
                            <p>
                                With a background in AI and hands-on experience in data analytics, I bridge the gap between technical execution and business strategy.
                            </p>
                        </div>
                    </motion.div>

                    {/* Timeline */}
                    <div className="space-y-8">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="flex gap-4 group"
                            >
                                <div className="flex flex-col items-center">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                                        <item.icon className="w-5 h-5" />
                                    </div>
                                    <div className="w-0.5 h-full bg-border group-hover:bg-primary/50 transition-colors duration-300 my-2" />
                                </div>
                                <div className="pb-8">
                                    <span className="text-sm text-primary font-medium">{item.year}</span>
                                    <h3 className="text-xl font-bold font-heading">{item.title}</h3>
                                    <p className="text-sm font-medium text-foreground/80 mb-2">{item.place}</p>
                                    <p className="text-muted-foreground">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
