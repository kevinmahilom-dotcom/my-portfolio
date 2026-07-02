'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { TypeAnimation } from 'react-type-animation'
import { personalInfo, stats } from '@/data/portfolioData'

export default function ParallaxHero() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [mounted, setMounted] = useState(false)
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start']
    })

    const y1 = useTransform(scrollYProgress, [0, 1], [0, 200])
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 300])
    const y3 = useTransform(scrollYProgress, [0, 1], [0, 100])
    const y4 = useTransform(scrollYProgress, [0, 1], [0, 50])
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])
    const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

    const springY1 = useSpring(y1, { damping: 15, stiffness: 100 })
    const springY2 = useSpring(y2, { damping: 15, stiffness: 100 })
    const springY3 = useSpring(y3, { damping: 15, stiffness: 100 })
    const springY4 = useSpring(y4, { damping: 15, stiffness: 100 })

    useEffect(() => {
        setMounted(true)
        const handleMouseMove = (e) => {
            const rect = containerRef.current?.getBoundingClientRect()
            if (rect) {
                const x = (e.clientX - rect.left) / rect.width - 0.5
                const y = (e.clientY - rect.top) / rect.height - 0.5
                setMousePosition({ x, y })
            }
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    // Fixed stars - no random values
    const stars = [
        { id: 1, x: 10, y: 15, size: 1.5, duration: 3, delay: 0 },
        { id: 2, x: 25, y: 30, size: 2, duration: 4, delay: 0.5 },
        { id: 3, x: 40, y: 10, size: 1, duration: 2.5, delay: 1 },
        { id: 4, x: 55, y: 45, size: 2.5, duration: 3.5, delay: 1.5 },
        { id: 5, x: 70, y: 20, size: 1.5, duration: 4.5, delay: 0.8 },
        { id: 6, x: 85, y: 60, size: 2, duration: 3, delay: 2 },
        { id: 7, x: 15, y: 70, size: 1, duration: 5, delay: 1.2 },
        { id: 8, x: 35, y: 85, size: 2, duration: 3.8, delay: 0.3 },
        { id: 9, x: 50, y: 55, size: 1.5, duration: 4.2, delay: 1.8 },
        { id: 10, x: 65, y: 75, size: 2.5, duration: 3.2, delay: 2.5 },
        { id: 11, x: 80, y: 35, size: 1, duration: 4.8, delay: 0.6 },
        { id: 12, x: 5, y: 90, size: 2, duration: 3.6, delay: 1.4 },
        { id: 13, x: 45, y: 5, size: 1.5, duration: 4, delay: 2.2 },
        { id: 14, x: 90, y: 80, size: 2, duration: 3.4, delay: 0.9 },
        { id: 15, x: 20, y: 50, size: 1, duration: 5.2, delay: 1.6 },
    ]

    // Fixed orbs
    const orbs = [
        { x: 10, y: 20, size: 400, color: '#4f8cf7', delay: 0 },
        { x: 80, y: 40, size: 300, color: '#8b5cf6', delay: 2 },
        { x: 50, y: 70, size: 350, color: '#ec4899', delay: 4 },
    ]

    if (!mounted) {
        return (
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="inline-block w-16 h-16 border-4 border-ai-blue/20 border-t-ai-blue rounded-full animate-spin" />
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24 lg:pt-28"
        >
            {/* Stars Background */}
            <div className="absolute inset-0">
                {stars.map((star) => (
                    <motion.div
                        key={star.id}
                        className="absolute rounded-full bg-white"
                        style={{
                            left: `${star.x}%`,
                            top: `${star.y}%`,
                            width: star.size,
                            height: star.size,
                        }}
                        animate={{
                            opacity: [0.2, 1, 0.2],
                            scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                            duration: star.duration,
                            delay: star.delay,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </div>

            {/* Floating Orbs */}
            {orbs.map((orb, index) => (
                <motion.div
                    key={index}
                    className="absolute rounded-full"
                    style={{
                        left: `${orb.x}%`,
                        top: `${orb.y}%`,
                        width: orb.size,
                        height: orb.size,
                        background: `radial-gradient(circle, ${orb.color}33, transparent 70%)`,
                        filter: 'blur(60px)',
                        y: springY4,
                    }}
                    animate={{
                        x: [0, 20, -10, 0],
                        y: [0, -20, 10, 0],
                    }}
                    transition={{
                        duration: 8 + index * 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: orb.delay,
                    }}
                />
            ))}

            {/* Floating Shapes */}
            <motion.div
                className="absolute top-20 left-10 w-32 h-32 border border-ai-blue/20 rounded-full hidden md:block"
                style={{ y: springY2 }}
                animate={{
                    rotate: [0, 360],
                    borderRadius: ['50%', '30%', '50%'],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            />

            <motion.div
                className="absolute bottom-20 right-10 w-24 h-24 border border-ai-purple/20 hidden md:block"
                style={{ y: springY1 }}
                animate={{
                    rotate: [0, -360],
                    borderRadius: ['20%', '60%', '20%'],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            />

            {/* Main Content */}
            <motion.div
                style={{
                    scale,
                    opacity,
                }}
                className="container mx-auto px-4 relative z-10"
            >
                <motion.div
                    className="flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-20 max-w-6xl mx-auto"
                    style={{
                        transform: `rotateY(${mousePosition.x * 3}deg) rotateX(${-mousePosition.y * 3}deg)`,
                        transition: 'transform 0.1s ease-out',
                    }}
                >
                    {/* Left Side - Profile Image & Stats */}
                    <motion.div
                        className="flex-shrink-0 flex flex-col items-center"
                        style={{ y: springY3 }}
                    >
                        <motion.div
                            className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56"
                            animate={{
                                rotate: [0, 360],
                            }}
                            transition={{
                                duration: 25,
                                repeat: Infinity,
                                ease: 'linear',
                            }}
                        >
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-ai-blue via-ai-purple to-ai-pink animate-spin-slow" />
                            <div className="absolute inset-[4px] rounded-full bg-[#0a0a12] overflow-hidden">
                                <div className="w-full h-full flex items-center justify-center text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold gradient-2026">
                                    {personalInfo.initials}
                                </div>
                            </div>
                        </motion.div>

                        {/* Stats moved to side */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                            className="mt-6 md:mt-8 grid grid-cols-2 gap-2 sm:gap-3 w-full max-w-xs md:max-w-sm"
                        >
                            {stats.map((stat) => (
                                <div key={stat.label} className="text-center glass-parallax rounded-xl p-2 sm:p-3">
                                    <div className="text-xl sm:text-2xl font-bold gradient-2026">{stat.value}</div>
                                    <div className="text-[10px] sm:text-xs text-gray-400 truncate">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Side - Content */}
                    <div className="flex-1 text-center lg:text-left">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block px-4 sm:px-6 py-2 sm:py-3 rounded-full glass-parallax text-xs sm:text-sm mb-4 sm:mb-6"
                        >
                            <span className="gradient-2026">🚀 2026 Parallax Experience</span>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-fluid-hero font-bold mb-3 sm:mb-4"
                        >
                            <span className="gradient-2026">{personalInfo.name}</span>
                            <br />
                            <TypeAnimation
                                sequence={[
                                    'Full Stack Architect',
                                    2000,
                                    'Tech Leader',
                                    2000,
                                    'Cloud Native Expert',
                                    2000,
                                    'Microservices Specialist',
                                    2000,
                                    'Senior Developer',
                                    2000,
                                ]}
                                wrapper="span"
                                speed={50}
                                repeat={Infinity}
                                className="gradient-2026"
                            />
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0"
                        >
                            {personalInfo.bio}
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="flex flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start"
                        >
                            <motion.a
                                href="#projects"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-ai-blue to-ai-purple text-white font-semibold text-sm sm:text-base hover:shadow-2xl hover:shadow-ai-blue/20 transition-all"
                            >
                                Explore My Work
                            </motion.a>

                            <motion.a
                                href="#contact"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 sm:px-8 py-3 sm:py-4 rounded-full glass-parallax font-semibold text-sm sm:text-base"
                            >
                                Let's Connect
                            </motion.a>
                        </motion.div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 sm:bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 z-20"
                style={{ y: springY4 }}
            >
                <span className="text-xs text-gray-500 uppercase tracking-wider">Scroll to explore</span>
                <motion.div
                    animate={{ y: [0, 15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-[1px] h-8 sm:h-12 bg-gradient-to-b from-ai-blue to-transparent"
                />
            </motion.div>
        </section>
    )
}
