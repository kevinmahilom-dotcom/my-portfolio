import { motion } from 'framer-motion'

export default function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
    const variants = {
        primary: 'bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90',
        secondary: 'glass-effect hover:bg-white/10',
        outline: 'border-2 border-blue-500 hover:bg-blue-500/10'
    }

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg'
    }

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${variants[variant]} ${sizes[size]} rounded-full font-semibold transition-all ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    )
}
