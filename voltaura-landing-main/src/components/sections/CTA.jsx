// CTA.jsx — expandable CTA with in-box animated form

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from '../ui/Icon'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

export function CTA() {
    const ref = useScrollAnimation()
    const [isExpanded, setIsExpanded] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: '',
        propertyType: '',
        currentBill: '',
        buildingSpace: '',
        need: '',
    })

    const handleExpand = () => setIsExpanded(true)

    const handleClose = () => {
        setIsExpanded(false)
        setFormData({
            name: '',
            mobile: '',
            email: '',
            propertyType: '',
            currentBill: '',
            buildingSpace: '',
            need: '',
        })
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        try {
            await new Promise((resolve) => setTimeout(resolve, 700))
            alert('Thank you! Your request has been submitted.')
            handleClose()
        } catch (error) {
            console.error('Error submitting request:', error)
            alert('Failed to submit. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const formContainerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.04,
                delayChildren: 0.06,
            },
        },
    }

    const formItemVariants = {
        hidden: { opacity: 0, y: 8 },
        show: { opacity: 1, y: 0, transition: { duration: 0.22 } },
    }

    return (
        <section id="contact" ref={ref} className="fade-in-section py-16 sm:py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className={`mesh-gradient rounded-[2rem] sm:rounded-[3rem] text-center text-bg-dark relative overflow-hidden group transition-all duration-500 ${isExpanded ? 'p-1 sm:p-2 lg:p-2' : 'p-6 sm:p-10 lg:p-24'}`}>
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                    <div className="relative z-10">
                        <AnimatePresence mode="wait" initial={false}>
                            {!isExpanded ? (
                                <motion.div
                                    key="collapsed"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tighter mb-6 sm:mb-8 leading-tight max-w-4xl mx-auto">
                                        Ready for True<br />Energy Independence?
                                    </h2>
                                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
                                        <motion.div className="inline-block relative w-full sm:w-auto">
                                            <motion.div
                                                style={{ borderRadius: '18px' }}
                                                layout
                                                layoutId="cta-card"
                                                className="absolute inset-0 bg-bg-dark shadow-xl shadow-black/20"
                                            />
                                            <motion.button
                                                id="claim-subsidy"
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ duration: 0.2 }}
                                                onClick={handleExpand}
                                                className="relative w-full sm:w-auto px-6 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg text-white flex items-center justify-center gap-2"
                                            >
                                                Claim Assured Subsidy
                                                <Icon name="request_quote" size={20} />
                                            </motion.button>
                                        </motion.div>

                                        <button
                                            type="button"
                                            disabled
                                            aria-disabled="true"
                                            className="w-full sm:w-auto bg-white/20 backdrop-blur-md border-2 border-bg-dark/20 text-bg-dark px-6 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg transition-all shadow-lg flex items-center justify-center gap-2 cursor-not-allowed"
                                        >
                                            <span className="inline-block text-center leading-tight">
                                                <span className="block">Subscribe to AI O&amp;M</span>
                                                <span className="block text-xs font-semibold opacity-70 mt-1">Coming Soon</span>
                                            </span>
                                            <Icon name="handyman" size={20} />
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="expanded"
                                    initial={{ opacity: 0, y: 14, scale: 0.99 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.99 }}
                                    transition={{ duration: 0.32, ease: 'easeOut' }}
                                    className="w-full mx-auto"
                                >
                                    <motion.div
                                        layout
                                        layoutId="cta-card"
                                        transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                                        className="relative w-full rounded-[2rem] sm:rounded-[3rem] bg-white p-4 sm:p-6 lg:p-8 text-left shadow-2xl"
                                        style={{ borderRadius: '3rem' }}
                                    >
                                        <button
                                            type="button"
                                            onClick={handleClose}
                                            className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
                                            aria-label="Close"
                                        >
                                            <Icon name="close" size={20} />
                                        </button>
                                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mb-2 pr-12">Claim your assured subsidy</h2>
                                        <p className="text-slate-600 text-sm sm:text-base mb-4 pr-12 sm:pr-0">Share your details and our team will prepare your subsidy eligibility, estimated solar size, and payback guidance.</p>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-bold tracking-wide uppercase">Quick Form</span>
                                            <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold tracking-wide uppercase">2 Min</span>
                                            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold tracking-wide uppercase">Expert Callback</span>
                                        </div>

                                        <motion.form
                                            variants={formContainerVariants}
                                            initial="hidden"
                                            animate="show"
                                            className="grid lg:grid-cols-2 gap-4 sm:gap-5"
                                            onSubmit={handleSubmit}
                                        >
                                            <motion.label variants={formItemVariants} className="block lg:col-span-2">
                                                <span className="block text-xs font-bold tracking-widest text-slate-700 uppercase mb-2">Name</span>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow"
                                                    placeholder="Enter your name"
                                                />
                                            </motion.label>

                                            <motion.label variants={formItemVariants} className="block">
                                                <span className="block text-xs font-bold tracking-widest text-slate-700 uppercase mb-2">Mobile Number</span>
                                                <input
                                                    type="tel"
                                                    name="mobile"
                                                    value={formData.mobile}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow"
                                                    placeholder="Enter mobile number"
                                                />
                                            </motion.label>

                                            <motion.label variants={formItemVariants} className="block">
                                                <span className="block text-xs font-bold tracking-widest text-slate-700 uppercase mb-2">Email</span>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow"
                                                    placeholder="Enter email"
                                                />
                                            </motion.label>

                                            <motion.label variants={formItemVariants} className="block">
                                                <span className="block text-xs font-bold tracking-widest text-slate-700 uppercase mb-2">Property Type</span>
                                                <select
                                                    name="propertyType"
                                                    value={formData.propertyType}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50/60 text-slate-900 px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                                                >
                                                    <option value="" disabled className="text-slate-400">Select type</option>
                                                    <option value="residential">Residential</option>
                                                    <option value="commercial">Commercial</option>
                                                    <option value="industrial">Industrial</option>
                                                </select>
                                            </motion.label>

                                            <motion.label variants={formItemVariants} className="block">
                                                <span className="block text-xs font-bold tracking-widest text-slate-700 uppercase mb-2">Current Bill (Rs)</span>
                                                <input
                                                    type="number"
                                                    name="currentBill"
                                                    value={formData.currentBill}
                                                    onChange={handleInputChange}
                                                    min="0"
                                                    required
                                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow"
                                                    placeholder="Eg. 4500"
                                                />
                                            </motion.label>

                                            <motion.label variants={formItemVariants} className="block">
                                                <span className="block text-xs font-bold tracking-widest text-slate-700 uppercase mb-2">Building Space (sq ft)</span>
                                                <input
                                                    type="number"
                                                    name="buildingSpace"
                                                    value={formData.buildingSpace}
                                                    onChange={handleInputChange}
                                                    min="0"
                                                    required
                                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow"
                                                    placeholder="Eg. 1200"
                                                />
                                            </motion.label>

                                            <motion.label variants={formItemVariants} className="block lg:col-span-2">
                                                <span className="block text-xs font-bold tracking-widest text-slate-700 uppercase mb-2">Need</span>
                                                <textarea
                                                    name="need"
                                                    value={formData.need}
                                                    onChange={handleInputChange}
                                                    rows={4}
                                                    required
                                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 px-4 py-3 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none transition-shadow"
                                                    placeholder="Tell us your requirement"
                                                />
                                            </motion.label>

                                            <motion.button
                                                variants={formItemVariants}
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="lg:col-span-2 w-full px-8 py-3.5 rounded-2xl bg-primary text-white font-bold hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                                            >
                                                {isSubmitting ? 'Submitting...' : 'Submit'}
                                            </motion.button>
                                        </motion.form>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="absolute -top-20 -right-20 size-64 bg-white/20 rounded-full blur-3xl" />
                    <div className="absolute -bottom-20 -left-20 size-64 bg-orange-600/20 rounded-full blur-3xl" />
                </div>
            </div>
        </section>
    )
}
