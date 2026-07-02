'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import * as Icons from 'react-icons/fa'
import * as SiIcons from 'react-icons/si'
import { skills } from '@/data/portfolioData'

// Map icon names to actual components
const iconMap = {
    FaReact: Icons.FaReact,
    FaNodeJs: Icons.FaNodeJs,
    FaDocker: Icons.FaDocker,
    FaPython: Icons.FaPython,
    FaAws: Icons.FaAws,
    FaGitAlt: Icons.FaGitAlt,
    FaDatabase: Icons.FaDatabase,
    SiNextdotjs: SiIcons.SiNextdotjs,
    SiTypescript: SiIcons.SiTypescript,
    SiTailwindcss: SiIcons.SiTailwindcss,
    SiPrisma: SiIcons.SiPrisma,
    SiGraphql: SiIcons.SiGraphql,
    SiKubernetes: SiIcons.SiKubernetes,
}

// Individual Skill Card Component
function SkillCard({ skill, index, scrollYProgress, mousePosition, isHovered, onHover, onLeave, onMouseMove }) {
    const IconComponent = iconMap[skill.icon] || Icons.FaCode

    // Hooks must be called at the top level of this component
    const skillRotateX = useTransform(scrollYProgress, [0, 1], [0, 10 * (index % 3 + 1)])
    const skillRotateY = useTransform(scrollYProgress, [0, 1], [0, -10 * (index % 3 + 1)])
    const skillScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1.05])

    const springSkillRotateX = useSpring(skillRotateX, { damping: 20, stiffness: 100 })
    const springSkillRotateY = useSpring(skillRotateY, { damping: 20, stiffness: 100 })
    const springSkillScale = useSpring(skillScale, { damping: 20, stiffness: 100 })

    const isActive = isHovered === skill.name

    return (
        <motion.div
            className="glass-parallax p-6 rounded-2xl group cursor-pointer"
            style={{
                rotateX: isActive ? mousePosition.y * 20 : springSkillRotateX,
                rotateY: isActive ? mousePosition.x * -20 : springSkillRotateY,
                scale: isActive ? 1.05 : springSkillScale,
                transformStyle: 'preserve-3d',
                transition: 'all 0.3s ease',
                position: 'relative',
            }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay: index * 0.05,
                ease: 'easeOut'
            }}
            viewport={{ once: true }}
            onMouseMove={(e) => onMouseMove(e, skill.name)}
            onMouseEnter={() => onHover(skill.name)}
            onMouseLeave={onLeave}
        >
            {/* Glow effect on hover */}
            <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    background: `radial-gradient(circle at ${mousePosition.x * 100 + 50}% ${mousePosition.y * 100 + 50}%, ${skill.color}33, transparent 70%)`,
                }}
            />

            {/* Skill Icon with 3D lift */}
            <motion.div
                className="relative flex flex-col items-center"
                whileHover={{
                    y: -10,
                    transition: { duration: 0.3 }
                }}
            >
                <motion.div
                    className="relative"
                    animate={isActive ? {
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.1, 1],
                    } : {}}
                    transition={{
                        duration: 0.5,
                        repeat: isActive ? Infinity : 0,
                    }}
                >
                    <IconComponent
                        className="text-5xl mx-auto mb-4 transition-all duration-300"
                        style={{
                            color: skill.color,
                            filter: isActive ? `drop-shadow(0 0 20px ${skill.color}66)` : 'none',
                        }}
                    />
                </motion.div>

                {/* Skill Name with Animation */}
                <motion.div
                    className="text-sm font-semibold mb-3 relative"
                    animate={isActive ? {
                        scale: 1.1,
                        color: skill.color,
                    } : {}}
                >
                    {skill.name}
                </motion.div>

                {/* Animated Skill Bar with 3D depth */}
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden relative">
                    <motion.div
                        className="h-full rounded-full"
                        style={{
                            background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`,
                            boxShadow: `0 0 20px ${skill.color}33`,
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{
                            duration: 1.5,
                            delay: index * 0.05,
                            ease: 'easeOut'
                        }}
                        viewport={{ once: true }}
                    />
                    {/* Glow effect on bar */}
                    <motion.div
                        className="absolute inset-0 rounded-full"
                        style={{
                            background: `linear-gradient(90deg, transparent, ${skill.color}44, transparent)`,
                        }}
                        animate={isActive ? {
                            x: ['-100%', '100%'],
                        } : {}}
                        transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: 'linear',
                        }}
                    />
                </div>

                {/* Percentage with pulse on hover */}
                <motion.span
                    className="text-xs text-gray-400 mt-2 block"
                    animate={isActive ? {
                        scale: 1.1,
                        color: skill.color,
                    } : {}}
                >
                    {skill.level}% Proficiency
                </motion.span>

                {/* Skill Level Indicator */}
                <motion.div
                    className="absolute -top-2 -right-2 w-2 h-2 rounded-full"
                    style={{ background: skill.color }}
                    animate={isActive ? {
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5],
                    } : {}}
                    transition={{
                        duration: 1,
                        repeat: Infinity,
                    }}
                />

                {/* 3D Depth Number */}
                <motion.div
                    className="absolute -bottom-2 -right-2 text-6xl font-bold text-white/5"
                    style={{
                        transform: 'translateZ(-20px)',
                    }}
                    animate={isActive ? {
                        scale: 1.5,
                        opacity: 0.1,
                    } : {}}
                >
                    {String(index + 1).padStart(2, '0')}
                </motion.div>
            </motion.div>
        </motion.div>
    )
}

export default function ParallaxSkills() {
    const containerRef = useRef(null)
    const [hoveredSkill, setHoveredSkill] = useState(null)
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    })

    // Parallax transforms
    const y = useTransform(scrollYProgress, [0, 1], [100, -100])
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1])
    const rotateX = useTransform(scrollYProgress, [0, 1], [5, -5])
    const rotateY = useTransform(scrollYProgress, [0, 1], [-5, 5])

    // Spring for smooth animations
    const springY = useSpring(y, { damping: 20, stiffness: 100 })
    const springScale = useSpring(scale, { damping: 20, stiffness: 100 })
    const springRotateX = useSpring(rotateX, { damping: 20, stiffness: 100 })
    const springRotateY = useSpring(rotateY, { damping: 20, stiffness: 100 })

    // Mouse tracking for 3D effect
    const handleMouseMove = (e, skillName) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        setMousePosition({ x, y })
    }

    const handleHover = (skillName) => {
        setHoveredSkill(skillName)
    }

    const handleLeave = () => {
        setHoveredSkill(null)
        setMousePosition({ x: 0, y: 0 })
    }

    // Fixed particles - no random values
    const particles = [
        { id: 0, x: 10, y: 15, size: 1.5, duration: 6, delay: 0 },
        { id: 1, x: 25, y: 30, size: 2, duration: 8, delay: 1 },
        { id: 2, x: 40, y: 5, size: 1, duration: 7, delay: 2 },
        { id: 3, x: 55, y: 45, size: 2.5, duration: 9, delay: 0.5 },
        { id: 4, x: 70, y: 20, size: 1.5, duration: 6, delay: 1.5 },
        { id: 5, x: 85, y: 60, size: 2, duration: 8, delay: 2.5 },
        { id: 6, x: 15, y: 70, size: 1, duration: 7, delay: 3 },
        { id: 7, x: 35, y: 85, size: 2, duration: 9, delay: 0.8 },
        { id: 8, x: 50, y: 55, size: 1.5, duration: 6, delay: 1.8 },
        { id: 9, x: 65, y: 75, size: 2.5, duration: 8, delay: 2.8 },
        { id: 10, x: 80, y: 35, size: 1, duration: 7, delay: 3.5 },
        { id: 11, x: 5, y: 90, size: 2, duration: 9, delay: 0.3 },
        { id: 12, x: 45, y: 5, size: 1.5, duration: 6, delay: 1.2 },
        { id: 13, x: 90, y: 80, size: 2, duration: 8, delay: 2.2 },
        { id: 14, x: 20, y: 50, size: 1, duration: 7, delay: 3.2 },
        { id: 15, x: 75, y: 10, size: 2.5, duration: 9, delay: 0.6 },
        { id: 16, x: 60, y: 95, size: 1.5, duration: 6, delay: 1.6 },
        { id: 17, x: 30, y: 40, size: 2, duration: 8, delay: 2.6 },
        { id: 18, x: 95, y: 50, size: 1, duration: 7, delay: 3.6 },
        { id: 19, x: 48, y: 78, size: 2, duration: 9, delay: 0.9 },
        { id: 20, x: 12, y: 25, size: 1.5, duration: 6, delay: 1.9 },
        { id: 21, x: 88, y: 15, size: 2, duration: 8, delay: 2.9 },
        { id: 22, x: 42, y: 65, size: 1, duration: 7, delay: 3.9 },
        { id: 23, x: 78, y: 45, size: 2.5, duration: 9, delay: 0.4 },
        { id: 24, x: 22, y: 82, size: 1.5, duration: 6, delay: 1.4 },
        { id: 25, x: 92, y: 38, size: 2, duration: 8, delay: 2.4 },
        { id: 26, x: 52, y: 18, size: 1, duration: 7, delay: 3.4 },
        { id: 27, x: 68, y: 88, size: 2.5, duration: 9, delay: 0.7 },
        { id: 28, x: 8, y: 58, size: 1.5, duration: 6, delay: 1.7 },
        { id: 29, x: 32, y: 22, size: 2, duration: 8, delay: 2.7 },
    ]

    if (!mounted) {
        return (
            <section className="py-15 relative overflow-hidden min-h-screen" id="skills">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="inline-block w-16 h-16 border-4 border-ai-blue/20 border-t-ai-blue rounded-full animate-spin" />
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section ref={containerRef} className="py-15 relative overflow-hidden min-h-screen" id="skills">
            {/* Animated Background Particles - Fixed values */}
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
                            background: `radial-gradient(circle, rgba(79, 140, 247, 0.1), transparent)`,
                        }}
                        animate={{
                            x: [0, 30, -20, 0],
                            y: [0, -20, 30, 0],
                            opacity: [0, 1, 0.5, 0],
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

            {/* Background Orbs with Parallax */}
            <motion.div
                className="absolute top-20 right-20 w-96 h-96 bg-ai-blue/5 rounded-full filter blur-3xl"
                style={{ y: springY }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            <motion.div
                className="absolute bottom-20 left-20 w-80 h-80 bg-ai-purple/5 rounded-full filter blur-3xl"
                style={{ y: springY }}
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 2,
                }}
            />

            <motion.div
                style={{
                    y: springY,
                    opacity,
                    scale: springScale,
                    rotateX: springRotateX,
                    rotateY: springRotateY,
                }}
                className="container mx-auto px-4 relative z-10"
            >
                {/* Section Header with Parallax */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <motion.span
                        className="inline-block px-6 py-3 rounded-full glass-parallax text-sm mb-6"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                    >
                        🧠 Parallax Skillset
                    </motion.span>
                    <motion.h2
                        className="text-fluid-section font-bold"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        <span className="gradient-2026">Technical Expertise</span>
                    </motion.h2>
                    <motion.p
                        className="text-xl text-gray-300 max-w-2xl mx-auto mt-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        Hover over skills to experience the 3D parallax depth effect
                    </motion.p>
                </motion.div>

                {/* Skills Grid with 3D Parallax */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 perspective-3d">
                    {skills.map((skill, index) => (
                        <SkillCard
                            key={skill.name}
                            skill={skill}
                            index={index}
                            scrollYProgress={scrollYProgress}
                            mousePosition={mousePosition}
                            isHovered={hoveredSkill}
                            onHover={handleHover}
                            onLeave={handleLeave}
                            onMouseMove={handleMouseMove}
                        />
                    ))}
                </div>

                {/* Bottom Decorative Line */}
                <motion.div
                    className="mt-20 w-32 h-1 mx-auto rounded-full"
                    style={{
                        background: 'linear-gradient(90deg, transparent, #4f8cf7, #8b5cf6, transparent)',
                    }}
                    initial={{ width: 0, opacity: 0 }}
                    whileInView={{ width: '8rem', opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                />
            </motion.div>

            {/* Floating Tech Tags */}
            <motion.div
                className="absolute top-10 left-10 text-xs text-ai-blue/30 font-mono hidden lg:block"
                animate={{
                    y: [0, -10, 0],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            >
                &lt;skills /&gt;
            </motion.div>

            <motion.div
                className="absolute bottom-10 right-10 text-xs text-ai-purple/30 font-mono hidden lg:block"
                animate={{
                    y: [0, 10, 0],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                }}
            >
                {'{ expertise }'}
            </motion.div>
        </section>
    )
}
