"use client";

import { motion } from "framer-motion";
import { GlowingEffect } from "@/components/ui/glowing-effect";

const skillCategories = [
    {
        title: "Data & Engineering",
        skills: ["Python", "SQL", "ETL Pipelines", "Power BI", "Tableau", "Excel", "Automation"],
    },
    {
        title: "AI & Machine Learning",
        skills: ["Predictive Modeling", "Forecasting", "NLP Basics", "Scikit-learn", "Pandas"],
    },
    {
        title: "Product & Business",
        skills: ["PRD Writing", "Wireframing", "Problem Scoping", "A/B Testing", "Strategy", "Business Analysis"],
    },
    {
        title: "Tools & Technologies",
        skills: ["Git & GitHub", "VS Code", "Jupyter Notebooks", "Figma", "Jira"],
    },
];

export function Skills() {
    return (
        <section id="skills" className="py-20 bg-secondary/30 relative">
            <div className="container px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
                        Technical <span className="text-primary">Skills</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        My arsenal of tools and technologies.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative rounded-2xl p-2"
                        >
                            <GlowingEffect
                                spread={40}
                                glow={true}
                                disabled={false}
                                proximity={64}
                                inactiveZone={0.01}
                                borderWidth={3}
                            />
                            <div className="relative h-full rounded-xl bg-card border border-border p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] hover:border-transparent transition-colors duration-300">
                                <h3 className="text-xl font-bold mb-6 font-heading">{category.title}</h3>
                                <div className="flex flex-wrap gap-3">
                                    {category.skills.map((skill) => (
                                        <motion.span
                                            key={skill}
                                            whileHover={{ scale: 1.05, backgroundColor: "var(--primary)", color: "#ffffff" }}
                                            className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium cursor-default border border-border transition-colors duration-200"
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
