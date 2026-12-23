import { useState } from 'react'
import { ArrowRight, Briefcase, MapPin, Clock, IndianRupee } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'

// Dummy data for open positions
const jobs = [
    {
        id: 1,
        title: 'Electrical Engineering Intern',
        department: 'Electrical Engineering',
        location: 'Coimbatore',
        type: 'Internship',
        salary: 'TBD',
        description: 'Support solar system design, site coordination, load analysis, and execution planning for residential and commercial installations.',
        requirements: [
            'Pursuing or recently completed a degree in Electrical or Electronics Engineering.',
            'Basic understanding of circuits, power systems, and solar components.',
            'Comfortable working with drawings, calculations, and field coordination.',
        ],
    },
    {
        id: 2,
        title: 'Product Design Intern',
        department: 'Design',
        location: 'Remote',
        type: 'Internship',
        salary: 'TBD',
        description: 'Help shape product flows, wireframes, visual concepts, and user-facing interfaces across the Voltaura digital experience.',
        requirements: [
            'Strong fundamentals in layout, typography, and interaction design.',
            'Portfolio with UI, product design, or case study work.',
            'Working knowledge of Figma and collaborative design workflows.',
        ],
    },
    {
        id: 3,
        title: 'UI/UX Design Intern',
        department: 'Design',
        location: 'Remote',
        type: 'Internship',
        salary: 'TBD',
        description: 'Design intuitive interfaces, improve usability, and contribute to user journeys for web-based solar products and dashboards.',
        requirements: [
            'Understanding of user flows, responsive design, and design systems.',
            'Ability to convert ideas into clear mockups and prototypes.',
            'Attention to detail in spacing, hierarchy, and component consistency.',
        ],
    },
    {
        id: 4,
        title: 'Full Stack Engineering Intern',
        department: 'Engineering',
        location: 'Remote',
        type: 'Internship',
        salary: 'TBD',
        description: 'Work across frontend and backend tasks, build internal tools, and support product features used across the Voltaura platform.',
        requirements: [
            'Familiarity with JavaScript, React, and API-based development.',
            'Comfortable with debugging, Git workflows, and writing maintainable code.',
            'Interest in building end-to-end web features in a fast-moving environment.',
        ],
    }
]

export default function Careers() {
    useSEO({
        title: 'Careers - Join Voltaura | Solar Energy Jobs',
        description: 'Join India\'s leading solar company. Explore internship and career opportunities in engineering, design, product, and operations at Voltaura.',
        keywords: 'solar jobs, careers, internship, engineering jobs, clean energy careers',
        ogImage: 'https://thevoltaura.com/favicon/voltaura_logo.jpg'
    })

    const [selectedJobId, setSelectedJobId] = useState(null)

    const toggleJobDetails = (jobId) => {
        setSelectedJobId((currentId) => (currentId === jobId ? null : jobId))
    }

    return (
        <main className="pt-20 sm:pt-24 pb-12 sm:pb-16 min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20 space-y-4 sm:space-y-6">
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Join our mission to <span className="text-primary">build the future</span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400">
                        We're a team of passionate builders creating tools that empower developers worldwide. Be part of something extraordinary.
                    </p>
                </div>

                {/* Open Positions Section */}
                <div>
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Open Positions</h2>
                            <p className="text-slate-600 dark:text-slate-400">Find your next role and do the best work of your career.</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {jobs.map((job) => (
                            <div key={job.id} className="group relative bg-white dark:bg-slate-800/50 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 md:p-8 hover:border-primary/50 transition-all duration-300">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="space-y-4 flex-grow">
                                        <div>
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
                                                <Briefcase className="w-4 h-4" />
                                                {job.department}
                                            </div>
                                            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                                                {job.title}
                                            </h3>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                                            <div className="flex items-center gap-1.5">
                                                <MapPin className="w-4 h-4" />
                                                {job.location}
                                            </div>
                                            <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                                            <div className="flex items-center gap-1.5">
                                                <Clock className="w-4 h-4" />
                                                {job.type}
                                            </div>
                                            <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                                            <div className="flex items-center gap-1.5">
                                                <IndianRupee className="w-4 h-4" />
                                                {job.salary}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 w-full md:w-auto">
                                        <a href={`mailto:hr@thevoltaura.com?subject=${encodeURIComponent(`Application for ${job.title}`)}`} className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors w-full md:w-auto">
                                            Apply Now
                                        </a>
                                        <button onClick={() => toggleJobDetails(job.id)} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors w-full md:w-auto">
                                            {selectedJobId === job.id ? 'Hide Details' : 'View Details'}
                                            <ArrowRight className={`w-4 h-4 transition-transform ${selectedJobId === job.id ? 'rotate-90' : ''}`} />
                                        </button>
                                    </div>
                                </div>

                                {selectedJobId === job.id && (
                                    <div className="mt-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-6 space-y-5">
                                        <div className="space-y-2">
                                            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Job Description</h4>
                                            <p className="text-slate-600 dark:text-slate-400">{job.description}</p>
                                        </div>

                                        <div className="space-y-2">
                                            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Requirements</h4>
                                            <ul className="space-y-2 text-slate-600 dark:text-slate-400 list-disc pl-5">
                                                {job.requirements.map((requirement) => (
                                                    <li key={requirement}>{requirement}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="rounded-xl bg-primary/10 text-slate-900 dark:text-white px-4 py-3 text-sm font-medium">
                                            Mail your resume and CV to
                                            {' '}
                                            <a href="mailto:hr@thevoltaura.com" className="text-primary underline underline-offset-4">
                                                hr@thevoltaura.com
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    )
}
