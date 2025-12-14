"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, LineChart, PieChart, LayoutDashboard, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { GlowingEffect } from "@/components/ui/glowing-effect";

const projects = [
    {
        title: "Blinkit Supply & Forecasting Analysis",
        description: "Optimized inventory management using predictive modeling to reduce stockouts and overstocking.",
        tags: ["Python", "Forecasting", "Data Viz"],
        icon: LineChart,
        color: "from-yellow-400 to-orange-500",
        link: "#",
        image: "/projects/blinkit-supply.png",
    },
    {
        title: "HR Dashboard Analysis",
        description: "Comprehensive dashboard for tracking employee retention, performance, and recruitment metrics.",
        tags: ["Power BI", "HR Analytics", "SQL"],
        icon: PieChart,
        color: "from-blue-400 to-cyan-500",
        link: "https://public.tableau.com/app/profile/a.c8613/viz/LIVEHRDashboardProject/MAINDASHBOARD",
        image: "/projects/hr-dashboard.png",
    },
    {
        title: "Stock Market Analysis",
        description: "Real-time stock trend analysis and visualization tool for market insights.",
        tags: ["Python", "Pandas", "Financial Analysis"],
        icon: BarChart3,
        color: "from-green-400 to-emerald-500",
        link: "https://public.tableau.com/app/profile/abhirajsingh/viz/StockMarketProjecct/Dashboard1",
        image: "/projects/stock-market.png",
    },
    {
        title: "Vendor Verification Portal",
        subtitle: "BharatNXT",
        description: "Streamlined vendor onboarding and verification process, reducing manual effort by 40%.",
        tags: ["React", "Node.js", "Process Optimization"],
        icon: ShieldCheck,
        color: "from-purple-400 to-pink-500",
        link: "#",
        image: "/projects/vendor-portal.png",
    },
    {
        title: "PO Tracking Dashboard",
        subtitle: "Powerplay",
        description: "Centralized purchase order tracking system for construction projects.",
        tags: ["Tableau", "SQL", "Dashboarding"],
        icon: LayoutDashboard,
        color: "from-red-400 to-rose-500",
        link: "#",
        image: "/projects/po-tracking.png",
    },
];

export function Projects() {
    return (
        <section id="projects" className="py-20 md:py-32">
            <div className="container px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
                        Featured <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Real-world problems solved with data and code.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative rounded-2xl p-2"
                        >
                            <GlowingEffect
                                spread={40}
                                glow={true}
                                disabled={false}
                                proximity={64}
                                inactiveZone={0.01}
                                borderWidth={3}
                            />
                            <div className="relative rounded-xl overflow-hidden bg-card border border-border h-full flex flex-col group-hover:border-transparent transition-colors">
                                <div className="h-48 relative overflow-hidden shrink-0">
                                    {/* @ts-ignore */}
                                    {project.image ? (
                                        <Image
                                            /* @ts-ignore */
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}>
                                            <project.icon className="absolute -bottom-4 -right-4 w-24 h-24 text-foreground/10 rotate-12" />
                                        </div>
                                    )}
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="mb-4">
                                        {/* @ts-ignore */}
                                        {project.subtitle && (
                                            <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1 block">
                                                {/* @ts-ignore */}
                                                {project.subtitle}
                                            </span>
                                        )}
                                        <h3 className="text-xl font-bold font-heading group-hover:text-primary transition-colors">
                                            {project.title}
                                        </h3>
                                    </div>

                                    <p className="text-muted-foreground mb-6 line-clamp-3">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground font-medium">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-auto">
                                        <Button variant="ghost" className="w-full group/btn justify-between" asChild>
                                            <Link href={project.link} target={project.link !== "#" ? "_blank" : "_self"}>
                                                View Case Study
                                                <ArrowUpRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
