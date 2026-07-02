'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { projects } from '@/data/portfolioData'

// Individual Project Card Component
function ProjectCard({ project, index, scrollYProgress, isHovered, onHover, onLeave }) {
    // Hooks must be called at the top level of this component
    const rotateX = useTransform(scrollYProgress, [0, 1], [0, 5 * (index + 1)])
    const rotateY = useTransform(scrollYProgress, [0, 1], [0, -5 * (index + 1)])
    const y = useTransform(scrollYProgress, [0, 1], [0, -30 * (index + 1)])

    const isActive = isHovered === project.id

    return (
        <motion.div
            className={`glass-parallax rounded-3xl p-8 relative group ${project.featured ? 'md:col-span-2' : ''}`}
            style={{
                rotateX: isActive ? 5 : rotateX,
                rotateY: isActive ? -5 : rotateY,
                y: isActive ? -10 : y,
                transformStyle: 'preserve-3d',
                transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }}
            onMouseEnter={() => onHover(project.id)}
            onMouseLeave={onLeave}
        >
            {/* Gradient Border Glow */}
            <div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl`}
            />

            {/* Content - Keep above the glow */}
            <div className="relative z-10">
                {/* Project Icon */}
                <div className="relative mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${project.gradient} flex items-center justify-center text-3xl shadow-lg`}>
                        {project.icon}
                    </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-3 gradient-2026">
                    {project.title}
                </h3>
                <p className="text-gray-300 mb-6">
                    {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1 text-xs rounded-full glass-parallax"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                    {project.githubUrl && (
                        <motion.a
                            whileHover={{ scale: 1.1 }}
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full glass-parallax hover:bg-white/10 transition-all"
                        >
                            <FaGithub className="text-white" size={18} />
                        </motion.a>
                    )}
                    {project.liveUrl && (
                        <motion.a
                            whileHover={{ scale: 1.1 }}
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full glass-parallax hover:bg-white/10 transition-all"
                        >
                            <FaExternalLinkAlt className="text-white" size={16} />
                        </motion.a>
                    )}
                </div>

                {/* Parallax Number */}
                <div className="absolute top-4 right-6 text-7xl font-bold text-white/5 pointer-events-none">
                    {String(index + 1).padStart(2, '0')}
                </div>

                {/* Featured Badge */}
                {project.featured && (
                    <div className="absolute top-4 left-15 px-3 py-1 rounded-full glass-parallax text-xs">
                        ⭐ Featured
                    </div>
                )}
            </div>
        </motion.div>
    )
}

export default function ParallaxProjects() {
    const containerRef = useRef(null)
    const [hoveredId, setHoveredId] = useState(null)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    })

    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
    const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.9])

    // Fixed particles for background
    const particles = [
        { id: 0, x: 10, y: 20, size: 2, duration: 7, delay: 0 },
        { id: 1, x: 85, y: 15, size: 1.5, duration: 9, delay: 1 },
        { id: 2, x: 45, y: 85, size: 2.5, duration: 6, delay: 2 },
        { id: 3, x: 92, y: 60, size: 1, duration: 8, delay: 0.5 },
        { id: 4, x: 20, y: 75, size: 2, duration: 7, delay: 1.5 },
        { id: 5, x: 70, y: 5, size: 1.5, duration: 9, delay: 2.5 },
        { id: 6, x: 5, y: 45, size: 2, duration: 6, delay: 3 },
        { id: 7, x: 55, y: 95, size: 1, duration: 8, delay: 0.8 },
        { id: 8, x: 35, y: 35, size: 2.5, duration: 7, delay: 1.8 },
        { id: 9, x: 78, y: 55, size: 1.5, duration: 9, delay: 2.8 },
        { id: 10, x: 60, y: 25, size: 2, duration: 6, delay: 3.5 },
        { id: 11, x: 15, y: 65, size: 1, duration: 8, delay: 0.3 },
    ]

    const handleHover = (id) => {
        setHoveredId(id)
    }

    const handleLeave = () => {
        setHoveredId(null)
    }

    if (!mounted) {
        return (
            <section className="py-15 relative overflow-hidden min-h-screen" id="projects">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="inline-block w-16 h-16 border-4 border-ai-blue/20 border-t-ai-blue rounded-full animate-spin" />
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section ref={containerRef} className="py-15 relative overflow-hidden min-h-screen" id="projects">
            {/* Background Particles */}
            <div className="absolute inset-0 pointer-events-none">
                {particles.map((particle) => (
                    <motion.div
                        key={particle.id}
                        className="absolute rounded-full"
                        style={{
                            left: `${particle.x}%`,
                            top: `${particle.y}%`,
                            width: particle.size,
                            height: particle.size,
                            background: `radial-gradient(circle, rgba(79, 140, 247, 0.08), transparent)`,
                        }}
                        animate={{
                            x: [0, 30, -20, 0],
                            y: [0, -20, 30, 0],
                            opacity: [0, 0.5, 0.3, 0],
                        }}
                        transition={{
                            duration: particle.duration,
                            delay: particle.delay,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </div>

            {/* Background Orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 left-20 w-96 h-96 bg-ai-blue/5 rounded-full filter blur-3xl" />
                <div className="absolute bottom-20 right-20 w-80 h-80 bg-ai-purple/5 rounded-full filter blur-3xl" />
            </div>

            <motion.div
                style={{ opacity, scale }}
                className="container mx-auto px-4 relative z-10"
            >
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="inline-block px-6 py-3 rounded-full glass-parallax text-sm mb-6">
                        🎯 Parallax Projects
                    </span>
                    <h2 className="text-fluid-section font-bold">
                        <span className="gradient-2026">Featured Works</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mt-4">
                        Scroll through our immersive project showcase with parallax depth
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-3d">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            scrollYProgress={scrollYProgress}
                            isHovered={hoveredId}
                            onHover={handleHover}
                            onLeave={handleLeave}
                        />
                    ))}
                </div>
            </motion.div>

            {/* Floating Decorations */}
            <motion.div
                className="absolute top-10 right-10 text-xs text-ai-blue/20 font-mono hidden lg:block"
                animate={{
                    y: [0, -10, 0],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            >
                &lt;projects /&gt;
            </motion.div>

            <motion.div
                className="absolute bottom-10 left-10 text-xs text-ai-purple/20 font-mono hidden lg:block"
                animate={{
                    y: [0, 10, 0],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                }}
            >
                {'{ portfolio }'}
            </motion.div>
        </section>
    )
}
