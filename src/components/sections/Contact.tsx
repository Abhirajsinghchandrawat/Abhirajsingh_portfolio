"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import Link from "next/link";

export function Contact() {
    return (
        <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />

            <div className="container px-6 mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
                        Get in <span className="text-primary">Touch</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Have a project in mind or just want to say hi?
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <div className="glass p-8 rounded-2xl space-y-6">
                            <h3 className="text-2xl font-bold font-heading">Let's Connect</h3>
                            <p className="text-muted-foreground">
                                I'm currently open to new opportunities and collaborations.
                                Feel free to reach out!
                            </p>

                            <div className="space-y-4">
                                <Link
                                    href="mailto:abhirajsingh26437@gmail.com"
                                    className="flex items-center gap-4 text-foreground hover:text-primary transition-colors p-3 rounded-lg hover:bg-secondary/50"
                                >
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <span className="font-medium">abhirajsingh26437@gmail.com</span>
                                </Link>

                                <Link
                                    href="https://www.linkedin.com/in/abhiraj-singh-chandrawat-74975a222/"
                                    target="_blank"
                                    className="flex items-center gap-4 text-foreground hover:text-primary transition-colors p-3 rounded-lg hover:bg-secondary/50"
                                >
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <Linkedin className="w-5 h-5" />
                                    </div>
                                    <span className="font-medium">LinkedIn Profile</span>
                                </Link>

                                <Link
                                    href="https://github.com/Abhirajsinghchandrawat"
                                    target="_blank"
                                    className="flex items-center gap-4 text-foreground hover:text-primary transition-colors p-3 rounded-lg hover:bg-secondary/50"
                                >
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        <Github className="w-5 h-5" />
                                    </div>
                                    <span className="font-medium">GitHub Profile</span>
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <form className="space-y-6 glass p-8 rounded-2xl">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium">Name</label>
                                <Input id="name" placeholder="Your Name" className="bg-background/50" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium">Email</label>
                                <Input id="email" type="email" placeholder="your@email.com" className="bg-background/50" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium">Message</label>
                                <Textarea id="message" placeholder="How can I help you?" className="bg-background/50 min-h-[120px]" />
                            </div>

                            <Button type="submit" className="w-full" variant="neon">
                                Send Message <Send className="ml-2 w-4 h-4" />
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
