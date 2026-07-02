'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope } from 'react-icons/fa'
import { personalInfo, navLinks } from '@/data/portfolioData'

const socialIcons = {
    FaGithub,
    FaLinkedin,
    FaFacebook,
    FaEnvelope,
}

const socialData = [
    { name: 'GitHub', icon: 'FaGithub', url: personalInfo.github },
    { name: 'LinkedIn', icon: 'FaLinkedin', url: personalInfo.linkedin },
    { name: 'Facebook', icon: 'FaFacebook', url: personalInfo.facebook },
    { name: 'Email', icon: 'FaEnvelope', url: `mailto:${personalInfo.email}` },
]

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t border-white/10 py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="text-2xl font-bold gradient-2026">
                            Portfolio
                        </Link>
                        <p className="text-gray-400 text-sm max-w-xs">
                            {personalInfo.bio}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Quick Links</h3>
                        <ul className="space-y-2">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Connect With Me</h3>
                        <div className="flex space-x-4">
                            {socialData.map((social) => {
                                const Icon = socialIcons[social.icon]
                                return (
                                    <motion.a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ y: -2, scale: 1.1 }}
                                        className="glass-parallax p-3 rounded-full hover:bg-white/10 transition-all"
                                        aria-label={social.name}
                                    >
                                        <Icon className="text-gray-400 hover:text-white transition-colors" size={20} />
                                    </motion.a>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-white/5 mt-8 pt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        © {currentYear} {personalInfo.name}. All rights reserved. Built with ❤️
                    </p>
                </div>
            </div>
        </footer>
    )
}
