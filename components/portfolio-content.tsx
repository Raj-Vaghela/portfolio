import Link from "next/link"
import { ArrowRight, BriefcaseBusiness, ExternalLink, GraduationCap, LayoutGrid, UserRound } from "lucide-react"
import { PortfolioCard } from "@/components/portfolio-card"
import { DialogButton } from "@/components/portfolio-actions"
import { ProfileLink, ProjectLinks, ProjectSourceStatus } from "@/components/profile-link"
import { currentWork, earlierRoles, education, highlights, profile, projects, professionalCases, technicalSkills } from "@/lib/profile"
import { raykdi } from "@/lib/freelance"

const highlightIcons = {
    finalist: { icon: "🏆", className: "text-yellow-400" },
    podium: { icon: "🥉", className: "text-yellow-400" },
    hackathon: { icon: "🎯", className: "text-blue-400" },
    leadership: { icon: "👥", className: "text-purple-400" },
    scholarship: { icon: "🎓", className: "text-green-400" },
} as const

interface PortfolioContentProps {
    /** Renders the copy shown inside the mobile drawer, over the wallpaper photo. */
    mobile?: boolean
}

export function PortfolioContent({ mobile = false }: PortfolioContentProps) {
    const idPrefix = mobile ? "mobile-" : ""

    return (
        <>
            {/* Me Section */}
            <section id={idPrefix + "me"} className="portfolio-content-section">
                <div>
                    <h2 className="portfolio-section-heading">
                        <UserRound aria-hidden="true" />
                        About
                    </h2>
                    <PortfolioCard wallpaper={mobile} className="portfolio-about space-y-4">
                        <p className="dark:text-white text-gray-800 text-lg leading-relaxed">
                            I&apos;m an <span className="dark:text-white text-black font-semibold">{profile.role}</span>, working across AI infrastructure, data engineering, backend systems and product development. I hold an MSc in Advanced Computer Science (Distinction) from the University of Leicester.
                        </p>
                        <p className="dark:text-white text-gray-900 text-base leading-relaxed">
                            I build systems that make cloud and GPU compute discoverable, deployable and reliable: from multi-cloud data pipelines and PostgreSQL architecture to Go-based backend services and intelligent applications grounded in live infrastructure data.
                        </p>
                        <p className="dark:text-white text-gray-900 text-base leading-relaxed">
                            My approach combines end-to-end ownership, design documentation, automated testing and operational reliability.
                        </p>

                        <div className="portfolio-about-facts">
                            <div className="portfolio-about-fact">
                                <div className="dark:text-white text-gray-800 text-sm mb-1">Location</div>
                                <div className="dark:text-white text-black font-medium">Leicester, UK</div>
                            </div>
                            <div className="portfolio-about-fact">
                                <div className="dark:text-white text-gray-800 text-sm mb-1">Status</div>
                                <div className="dark:text-white text-black font-medium flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500" />
                                    {profile.role}
                                </div>
                            </div>
                        </div>
                    </PortfolioCard>
                </div>
            </section>

            {/* Experience Section */}
            <section id={idPrefix + "experience"} className="portfolio-content-section">
                <div>
                    <h2 className="portfolio-section-heading">
                        <BriefcaseBusiness aria-hidden="true" />
                        Experience
                    </h2>
                    <div className="portfolio-content-stack">
                        <PortfolioCard wallpaper={mobile}>
                            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 mb-3">
                                <div>
                                    <div className="mb-1 flex items-center gap-2">
                                        <h3 className="text-2xl font-bold dark:text-white text-gray-800">{profile.employer}</h3>


                                    </div>
                                    <p className="dark:text-white text-gray-900 text-lg">{profile.role}</p>
                                </div>
                                <span className="dark:text-white text-gray-800 text-sm whitespace-nowrap">{profile.roleStart} to present</span>
                            </div>
                            <p className="dark:text-white text-gray-800 text-sm mb-4">Remote, UK</p>
                            <ul className="space-y-2 mt-4">
                                {currentWork.map((item) => (
                                    <li key={item} className="flex gap-2 dark:text-white text-gray-900 text-sm">
                                        <span className="dark:text-white text-gray-800">•</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </PortfolioCard>

                        {earlierRoles.map((job) => (
                            <PortfolioCard wallpaper={mobile} key={job.company}>
                                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 mb-3">
                                    <div>
                                        <div className="mb-1 flex items-center gap-2">
                                            <h3 className="text-2xl font-bold dark:text-white text-gray-800">{job.company}</h3>
                                            <ProfileLink href={job.companyLinkedIn} label="LinkedIn" description={`View ${job.company.replace(" Pvt. Ltd.", "")} on LinkedIn`} />
                                        </div>
                                        <p className="dark:text-white text-gray-900 text-lg">{job.role}</p>
                                    </div>
                                    <span className="dark:text-white text-gray-800 text-sm whitespace-nowrap">{job.dates}</span>
                                </div>
                                {job.programme && <p className="dark:text-white text-gray-900 text-base mb-3">{job.programme}</p>}
                                {job.location && <p className="dark:text-white text-gray-800 text-sm mb-4">{job.location}</p>}
                                <ul className={job.programme || job.location ? "space-y-2" : "space-y-2 mt-4"}>
                                    {job.highlights.map((item) => (
                                        <li key={item} className="flex gap-2 dark:text-white text-gray-900 text-sm">
                                            <span className="dark:text-white text-gray-800">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </PortfolioCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* Professional case studies */}
            <section className="portfolio-content-section" id={idPrefix + "professional-work"}>
                <div>
                    <h2 className="portfolio-section-heading"><BriefcaseBusiness aria-hidden="true" /> Engineering case studies</h2>
                    <p className="mb-4 text-sm dark:text-white/80 text-gray-800">Selected examples of my engineering work.</p>
                    <div className="portfolio-project-grid">
                        {professionalCases.map(item => (
                            <PortfolioCard wallpaper={mobile} key={item.title} className="flex h-full flex-col">
                                <h3 className="text-xl font-semibold dark:text-white text-gray-900">{item.title}</h3>
                                <p className="mt-2 text-sm font-medium dark:text-white text-gray-900">{item.summary}</p>
                                <p className="mt-2 text-sm leading-relaxed dark:text-white/80 text-gray-800 mb-auto">{item.details}</p>
                                <div className="mt-3 flex flex-wrap gap-1.5">{item.tags.map(tag => <span className="portfolio-tag" key={tag}>{tag}</span>)}</div>
                            </PortfolioCard>
                        ))}
                    </div>
                </div>
            </section>
            <section className="portfolio-content-section" id={idPrefix + "skills"}>
                <div>
                    <h2 className="portfolio-section-heading"><LayoutGrid aria-hidden="true" /> Technical skills</h2>
                    <PortfolioCard wallpaper={mobile}><div className="flex flex-wrap gap-2">{technicalSkills.map(skill => <span key={skill} className="portfolio-tag">{skill}</span>)}</div></PortfolioCard>
                </div>
            </section>

            {/* Projects Section */}
            <section id={idPrefix + "projects"} className="portfolio-content-section">
                <div>
                    <h2 className="portfolio-section-heading">
                        <LayoutGrid aria-hidden="true" />
                        Personal projects & freelance
                    </h2>
                    <div className="portfolio-content-stack">
                        <PortfolioCard wallpaper={mobile} className="portfolio-freelance-feature">
                            <p className="portfolio-card-accent text-sm font-medium">Freelance portfolio</p>
                            <h3 className="mt-1 text-xl font-semibold text-gray-900 dark:text-white">{raykdi.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-gray-800 dark:text-white/80">{raykdi.summary}</p>
                            <Link
                                href={"/freelance#" + raykdi.id}
                                className="portfolio-secondary mt-4 inline-flex"
                            >
                                View case study
                                <ArrowRight className="size-4" aria-hidden="true" />
                            </Link>
                        </PortfolioCard>

                        <div className="portfolio-project-grid">
                            {projects.map((project) => (
                                <PortfolioCard wallpaper={mobile} key={project.title} className="flex h-full flex-col">
                                    <div className="flex items-start justify-between gap-2">
                                        <h4 className="text-lg font-bold dark:text-white text-gray-800">{project.title}</h4>
                                        <ProjectLinks project={project} />
                                    </div>
                                    <p className="text-xs dark:text-white/70 text-gray-700 mb-2">{project.context}</p>
                                    <p className="dark:text-white text-gray-900 text-sm mb-auto">{project.description}</p>
                                    <div className="flex flex-wrap gap-1.5 mt-3">
                                        {project.tags.slice(0, 3).map((tag) => (
                                            <span key={tag} className="px-2 py-0.5 rounded-full bg-white/30 dark:bg-white/10 dark:text-white text-gray-800 text-xs border border-white/50 dark:border-transparent">{tag}</span>
                                        ))}
                                    </div>
                                    <ProjectSourceStatus project={project} />
                                </PortfolioCard>
                            ))}
                        </div>

                        {/* View All Button */}
                        <div className="flex justify-center pt-4">
                            <DialogButton dialog="projects" className="portfolio-secondary">
                                <span className="dark:text-white text-gray-800 font-medium">View All Projects</span>
                                <ExternalLink className="w-4 h-4 dark:text-white text-gray-800 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </DialogButton>
                        </div>
                    </div>
                </div>
            </section>

            {/* Education Section */}
            <section id={idPrefix + "education"} className="portfolio-content-section">
                <div>
                    <h2 className="portfolio-section-heading">
                        <GraduationCap aria-hidden="true" />
                        Education
                    </h2>
                    <div className="portfolio-content-stack">
                        {education.map((study) => (
                            <PortfolioCard wallpaper={mobile} key={study.degree}>
                                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                                    <div>
                                        <h3 className="text-2xl font-bold dark:text-white text-gray-800 mb-1">{study.degree}</h3>
                                        <p className="dark:text-white text-gray-900 text-lg">{study.subject}</p>
                                    </div>
                                    <div className="px-3 py-1 rounded-full bg-white/10 border border-white/30">
                                        <span className="dark:text-white text-gray-800 text-sm font-medium">{study.result}</span>
                                    </div>
                                </div>
                                <p className="dark:text-white text-gray-900 text-base mb-3">{study.institution}</p>
                                <p className="dark:text-white text-gray-800 text-sm mb-4">{study.dates}</p>
                                <div className="space-y-2">
                                    <p className="dark:text-white text-gray-900 text-sm">
                                        <span className="dark:text-white text-black font-medium">Key modules:</span> {study.modules.join(", ")}
                                    </p>
                                </div>
                            </PortfolioCard>
                        ))}

                        <PortfolioCard wallpaper={mobile}>
                            <h4 className="text-lg font-bold dark:text-white text-gray-800 mb-4">Highlights & Awards</h4>
                            <div className="grid gap-3">
                                {highlights.map((item) => (
                                    <div className="flex gap-3" key={item.title}>
                                        <span className={"mt-0.5 " + highlightIcons[item.kind].className} aria-hidden="true">{highlightIcons[item.kind].icon}</span>
                                        <p className="dark:text-white text-gray-900 text-sm"><span className="font-medium dark:text-white text-black">{item.title}</span>{item.title.endsWith(":") ? " " : " — "}{item.detail}</p>
                                    </div>
                                ))}
                            </div>
                        </PortfolioCard>
                    </div>
                </div>
            </section>
        </>
    )
}
