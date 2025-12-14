"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";

const experiences = [
    {
        role: "Consultant",
        company: "Powerplay",
        period: "Present",
        description: "Providing strategic insights and data-driven solutions to optimize business processes and decision-making.",
    },
    {
        role: "Data Analyst",
        company: "Slash Mark IT Solutions",
        period: "Internship",
        description: "Analyzed complex datasets to derive actionable business insights. Built dashboards and reports to visualize key performance metrics.",
    },
    {
        role: "Python Developer",
        company: "Oasis Infobyte",
        period: "Internship",
        description: "Developed Python scripts for automation and data processing. Collaborated on backend development tasks.",
    },
    {
        role: "Summer Intern",
        company: "byteXL",
        period: "Internship",
        description: "Gained hands-on experience in software development practices and coding standards.",
    },
];

const certifications = [
    "IBM Data Science Professional Certificate",
    "TATA Data Visualization",
    "PMI Project Management",
    "LinkedIn Learning: Python & SQL",
];

export function Experience() {
    return (
        <section id="experience" className="py-20 bg-secondary/30">
            <div className="container px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
                        Work <span className="text-primary">Experience</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        My professional journey and certifications.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16">
                    {/* Experience Timeline */}
                    <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative flex items-start pl-12 group"
                            >
                                <div className="absolute left-0 top-1 flex items-center justify-center w-10 h-10 rounded-full bg-background border border-border group-hover:border-primary group-hover:text-primary transition-colors shadow-sm z-10">
                                    <Briefcase className="w-5 h-5" />
                                </div>

                                <div className="relative w-full rounded-2xl border border-border/50 p-2">
                                    <GlowingEffect
                                        spread={40}
                                        glow={true}
                                        disabled={false}
                                        proximity={64}
                                        inactiveZone={0.01}
                                        borderWidth={3}
                                    />
                                    <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-xl border-0.5 bg-secondary/20 p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)]">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                                            <h3 className="text-lg font-bold font-heading">{exp.role}</h3>
                                            <span className="text-xs font-medium px-2 py-1 rounded bg-secondary text-secondary-foreground w-fit mt-1 sm:mt-0">
                                                {exp.period}
                                            </span>
                                        </div>
                                        <p className="text-primary font-medium mb-2">{exp.company}</p>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Certifications */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="glass p-8 rounded-2xl sticky top-24"
                        >
                            <h3 className="text-xl font-bold font-heading mb-6 flex items-center gap-2">
                                <AwardIcon className="w-6 h-6 text-primary" />
                                Certifications
                            </h3>
                            <ul className="space-y-4">
                                {certifications.map((cert, index) => (
                                    <motion.li
                                        key={index}
                                        initial={{ opacity: 0, x: 10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + index * 0.1 }}
                                        className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-primary/50" />
                                        {cert}
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function AwardIcon({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <circle cx="12" cy="8" r="7" />
            <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
        </svg>
    );
}
