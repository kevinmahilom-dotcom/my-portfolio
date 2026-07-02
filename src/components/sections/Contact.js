'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { personalInfo } from '@/data/portfolioData'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaMapMarkerAlt, FaPhone, FaCode } from 'react-icons/fa'

export default function ParallaxContact() {
    const containerRef = useRef(null)
    const [mounted, setMounted] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    })

    // Parallax transforms
    const y = useTransform(scrollYProgress, [0, 1], [50, -50])
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.95])
    const rotateX = useTransform(scrollYProgress, [0, 1], [3, -3])
    const rotateY = useTransform(scrollYProgress, [0, 1], [-3, 3])

    const springY = useSpring(y, { damping: 20, stiffness: 100 })
    const springScale = useSpring(scale, { damping: 20, stiffness: 100 })
    const springRotateX = useSpring(rotateX, { damping: 20, stiffness: 100 })
    const springRotateY = useSpring(rotateY, { damping: 20, stiffness: 100 })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSubmitting(false)
        setIsSubmitted(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setIsSubmitted(false), 5000)
    }

    // Floating particles for background
    const particles = [
        { id: 0, x: 5, y: 10, size: 2, duration: 7, delay: 0 },
        { id: 1, x: 15, y: 85, size: 1.5, duration: 9, delay: 1 },
        { id: 2, x: 88, y: 15, size: 2.5, duration: 6, delay: 2 },
        { id: 3, x: 92, y: 75, size: 1, duration: 8, delay: 0.5 },
        { id: 4, x: 75, y: 5, size: 2, duration: 7, delay: 1.5 },
        { id: 5, x: 3, y: 55, size: 1.5, duration: 9, delay: 2.5 },
        { id: 6, x: 95, y: 50, size: 2, duration: 6, delay: 3 },
        { id: 7, x: 50, y: 3, size: 1, duration: 8, delay: 0.8 },
        { id: 8, x: 45, y: 95, size: 2.5, duration: 7, delay: 1.8 },
        { id: 9, x: 70, y: 90, size: 1.5, duration: 9, delay: 2.8 },
        { id: 10, x: 25, y: 5, size: 2, duration: 6, delay: 3.5 },
        { id: 11, x: 85, y: 40, size: 1, duration: 8, delay: 0.3 },
    ]

    const contactInfo = [
        { icon: FaEnvelope, label: 'Email', value: personalInfo.email, link: `mailto:${personalInfo.email}` },
        { icon: FaGithub, label: 'GitHub', value: 'github.com/username', link: personalInfo.github },
        { icon: FaLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/username', link: personalInfo.linkedin },
        { icon: FaTwitter, label: 'Twitter', value: '@username', link: personalInfo.twitter },
    ]

    if (!mounted) {
        return (
            <section className="py-15 relative overflow-hidden min-h-screen" id="contact">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="inline-block w-16 h-16 border-4 border-ai-blue/20 border-t-ai-blue rounded-full animate-spin" />
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section ref={containerRef} className="py-15 relative overflow-hidden min-h-screen" id="contact">
            {/* Animated Background Particles */}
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
                            background: `radial-gradient(circle, rgba(236, 72, 153, 0.08), transparent)`,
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
            <motion.div
                className="absolute top-20 left-20 w-96 h-96 bg-ai-pink/5 rounded-full filter blur-3xl"
                style={{ y: springY }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            <motion.div
                className="absolute bottom-20 right-20 w-80 h-80 bg-ai-blue/5 rounded-full filter blur-3xl"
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
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.span
                        className="inline-block px-6 py-3 rounded-full glass-parallax text-sm mb-6"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                    >
                        📡 Parallax Contact
                    </motion.span>
                    <motion.h2
                        className="text-fluid-section font-bold"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        <span className="gradient-2026">Let's Create Something Amazing</span>
                    </motion.h2>
                    <motion.p
                        className="text-xl text-gray-300 max-w-2xl mx-auto mt-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        Ready to build the future? Let's connect and make it happen.
                    </motion.p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Contact Info Cards */}
                    <motion.div
                        className="lg:col-span-2 space-y-4"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        {contactInfo.map((info, index) => {
                            const Icon = info.icon
                            return (
                                <motion.a
                                    key={index}
                                    href={info.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="glass-parallax rounded-2xl p-5 flex items-center gap-4 group hover:border-ai-blue/20 transition-all duration-300 block"
                                    whileHover={{
                                        scale: 1.03,
                                        x: 5,
                                        transition: { duration: 0.3 }
                                    }}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <motion.div
                                        className="w-12 h-12 rounded-xl bg-gradient-to-r from-ai-blue/10 to-ai-purple/10 flex items-center justify-center flex-shrink-0"
                                        whileHover={{
                                            rotate: [0, 10, -10, 0],
                                            transition: { duration: 0.5 }
                                        }}
                                    >
                                        <Icon className="text-ai-blue text-xl" />
                                    </motion.div>
                                    <div>
                                        <div className="text-xs text-gray-400">{info.label}</div>
                                        <div className="text-sm font-medium group-hover:text-ai-blue transition-colors">
                                            {info.value}
                                        </div>
                                    </div>
                                </motion.a>
                            )
                        })}

                        {/* Availability Badge */}
                        <motion.div
                            className="glass-parallax rounded-2xl p-5"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                    <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75" />
                                </div>
                                <span className="text-sm text-gray-300">Available for freelance work</span>
                            </div>
                        </motion.div>

                        {/* Tech Stack Decoration */}
                        <motion.div
                            className="glass-parallax rounded-2xl p-5 hidden lg:block"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
                                <FaCode className="text-ai-blue" />
                                <span className="gradient-2026">const</span>
                                <span className="text-ai-cyan">contact</span>
                                <span className="text-white">=</span>
                                <span className="text-ai-pink">await</span>
                                <span className="text-white">connect()</span>
                                <span className="text-ai-cyan">;</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        className="lg:col-span-3"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <div className="glass-parallax rounded-3xl p-6 md:p-8">
                            {isSubmitted ? (
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-center py-12"
                                >
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            rotate: [0, 10, -10, 0],
                                        }}
                                        transition={{ duration: 0.5 }}
                                        className="text-6xl mb-4"
                                    >
                                        🎉
                                    </motion.div>
                                    <h3 className="text-2xl font-bold gradient-2026 mb-2">Message Sent!</h3>
                                    <p className="text-gray-400">Thanks for reaching out. I'll get back to you soon!</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <motion.div
                                            whileHover={{ scale: 1.02 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Your Name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-ai-blue focus:outline-none transition-all duration-300 text-white placeholder-gray-400"
                                            />
                                        </motion.div>
                                        <motion.div
                                            whileHover={{ scale: 1.02 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Your Email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-ai-blue focus:outline-none transition-all duration-300 text-white placeholder-gray-400"
                                            />
                                        </motion.div>
                                    </div>

                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <input
                                            type="text"
                                            name="subject"
                                            placeholder="Subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-ai-blue focus:outline-none transition-all duration-300 text-white placeholder-gray-400"
                                        />
                                    </motion.div>

                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <textarea
                                            rows="5"
                                            name="message"
                                            placeholder="Your Message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-ai-blue focus:outline-none transition-all duration-300 text-white placeholder-gray-400 resize-none"
                                        />
                                    </motion.div>

                                    <motion.button
                                        type="submit"
                                        disabled={isSubmitting}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-ai-blue to-ai-purple text-white font-semibold hover:shadow-2xl hover:shadow-ai-blue/20 transition-all duration-300 relative overflow-hidden group"
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            {isSubmitting ? (
                                                <>
                                                    <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message with Parallax ✨
                                                    <motion.span
                                                        animate={{ x: [0, 5, 0] }}
                                                        transition={{ duration: 1.5, repeat: Infinity }}
                                                    >
                                                        →
                                                    </motion.span>
                                                </>
                                            )}
                                        </span>
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-ai-purple to-ai-pink opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                        />
                                    </motion.button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Decorative Elements */}
                <motion.div
                    className="mt-16 flex justify-center gap-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    viewport={{ once: true }}
                >
                    <motion.div
                        animate={{
                            y: [0, -5, 0],
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    >
                        <span className="text-2xl text-ai-blue/20">✦</span>
                    </motion.div>
                    <motion.div
                        animate={{
                            y: [0, 5, 0],
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 0.5,
                        }}
                    >
                        <span className="text-2xl text-ai-purple/20">✦</span>
                    </motion.div>
                    <motion.div
                        animate={{
                            y: [0, -5, 0],
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 1,
                        }}
                    >
                        <span className="text-2xl text-ai-pink/20">✦</span>
                    </motion.div>
                </motion.div>

                {/* Footer Text */}
                <motion.div
                    className="mt-8 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    viewport={{ once: true }}
                >
                    <p className="text-sm text-gray-500 font-mono">
                        <span className="text-ai-blue">echo</span> <span className="text-ai-pink">"Let's build the future together"</span> 🚀
                    </p>
                </motion.div>
            </motion.div>

            {/* Floating Decorations */}
            <motion.div
                className="absolute top-20 right-10 text-xs text-ai-blue/20 font-mono hidden lg:block"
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
                {'{ connected }'}
            </motion.div>

            <motion.div
                className="absolute bottom-20 left-10 text-xs text-ai-purple/20 font-mono hidden lg:block"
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
                &lt;/contact&gt;
            </motion.div>
        </section>
    )
}
