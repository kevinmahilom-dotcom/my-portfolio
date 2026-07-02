'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { experience } from '@/data/portfolioData'

export default function ParallaxExperience() {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    })

    const y = useTransform(scrollYProgress, [0, 1], [50, -50])
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

    return (
        <section ref={containerRef} className="py-15 relative overflow-hidden min-h-screen" id="experience">
            {/* Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-20 right-20 w-96 h-96 bg-ai-pink/5 rounded-full filter blur-3xl" />
                <div className="absolute bottom-20 left-20 w-80 h-80 bg-ai-cyan/5 rounded-full filter blur-3xl" />
            </div>

            <motion.div style={{ y, opacity }} className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="inline-block px-6 py-3 rounded-full glass-parallax text-sm mb-6">
                        💼 11+ Years Experience
                    </span>
                    <h2 className="text-fluid-section font-bold">
                        <span className="gradient-2026">Professional Journey</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mt-4">
                        From startups to enterprise - building scalable solutions for over a decade
                    </p>
                </motion.div>

                <div className="space-y-8">
                    {experience.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-parallax rounded-3xl p-8 hover:border-ai-blue/20 transition-all duration-300"
                            whileHover={{ scale: 1.02, rotateX: 2, rotateY: 2 }}
                        >
                            <div className="flex flex-wrap items-start justify-between mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold gradient-2026">{exp.company}</h3>
                                    <p className="text-lg text-ai-blue font-semibold">{exp.role}</p>
                                </div>
                                <span className="px-4 py-2 rounded-full glass-parallax text-sm">
                                    {exp.period}
                                </span>
                            </div>

                            <p className="text-gray-300 mb-6">{exp.description}</p>

                            <div className="mb-6">
                                <h4 className="text-sm font-semibold text-gray-400 mb-3">Key Achievements:</h4>
                                <ul className="space-y-2">
                                    {exp.achievements.map((achievement, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.4, delay: i * 0.1 }}
                                            className="text-gray-300 text-sm flex items-start gap-2"
                                        >
                                            <span className="text-ai-blue text-lg">▸</span>
                                            {achievement}
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {exp.tech.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1 text-xs rounded-full glass-parallax"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}
