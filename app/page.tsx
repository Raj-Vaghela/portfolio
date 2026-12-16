import Link from "next/link"
import { ArrowDown, FileText, Github, Linkedin, Mail, Sparkles } from "lucide-react"
import type { ReactNode } from "react"
import { Afterword } from "@/components/afterword"
import { GlassOptics } from "@/components/glass-optics"
import { GradientBackground } from "@/components/gradient-background"
import { MobileDrawer } from "@/components/mobile-drawer"
import { DialogButton } from "@/components/portfolio-actions"
import { PortfolioContent } from "@/components/portfolio-content"
import { PortfolioDialogs } from "@/components/portfolio-dialogs"
import { PortfolioWelcome } from "@/components/portfolio-welcome"
import { ProfileImage } from "@/components/profile-image"
import { ProjectDetails } from "@/components/project-details"
import { ThemeToggle } from "@/components/theme-toggle"
import { profile } from "@/lib/profile"
import { wallpaperShade } from "@/lib/wallpaper"

const { github, linkedin } = profile
const imageUrl = process.env.NEXT_PUBLIC_IMAGE_URL || process.env.NEXT_PUBLIC_GOOGLE_DRIVE_IMAGE_URL || ""

function WallpaperGlassIcon({ children }: { children: ReactNode }) {
  return (
    <span className="portfolio-glass-button portfolio-wallpaper-control wallpaper-glass-icon" aria-hidden="true">
      {children}
    </span>
  )
}

// A Server Component: the page is static HTML. Only the controls that need the
// browser (dialogs, theme toggle, drawer, glass optics) ship JavaScript.
export default function Page() {
  return (
    <PortfolioDialogs projects={<ProjectDetails />}>
      <main className="portfolio-home">
        <GradientBackground desktopArtwork />
        <PortfolioWelcome />

        <div className="portfolio-desktop-shell hidden lg:block">
          <header className="portfolio-toolbar glass-lens-host">
            <GlassOptics surface="pill" />
            <a className="portfolio-wordmark" href="#home">Raj Vaghela</a>
            <nav aria-label="Portfolio" className="portfolio-nav">
              <a href="#experience">Work</a>
              <a href="#projects">Projects</a>
              <Link href="/freelance">Freelance</Link>
            </nav>
            <ThemeToggle optical />
          </header>

          <div className="portfolio-desktop" id="home">
            <section className="portfolio-hero" aria-labelledby="portfolio-name">
              <div>
                <p className="portfolio-kicker">{profile.role}</p>
                <h1 id="portfolio-name" className="portfolio-name">Raj Vaghela</h1>
                <p className="portfolio-summary">{profile.summary}</p>
                <div className="portfolio-hero-actions">
                  <a className="portfolio-primary portfolio-glass-button portfolio-glass-button--blue" href="#projects"><GlassOptics surface="button" />Explore projects <ArrowDown size={17} aria-hidden="true" /></a>
                  <DialogButton dialog="contact" className="portfolio-secondary portfolio-glass-button"><GlassOptics surface="button" />Get in touch</DialogButton>
                </div>
                <div className="portfolio-portrait-actions" aria-label="Profile links">
                  <a className="portfolio-glass-button" href={github} target="_blank" rel="noreferrer" title="GitHub" aria-label="GitHub"><GlassOptics surface="button" /><Github size={17} aria-hidden="true" /></a>
                  <a className="portfolio-glass-button" href={linkedin} target="_blank" rel="noreferrer" title="LinkedIn" aria-label="LinkedIn"><GlassOptics surface="button" /><Linkedin size={17} aria-hidden="true" /></a>
                  <a className="portfolio-glass-button" href="/cv.pdf" target="_blank" rel="noreferrer"><GlassOptics surface="button" /><FileText size={17} aria-hidden="true" /> CV</a>
                  <DialogButton dialog="chat" className="portfolio-glass-button"><GlassOptics surface="button" /><Sparkles size={17} aria-hidden="true" /> Chat with AI</DialogButton>
                </div>
              </div>

              <div className="portfolio-portrait-frame">
                {/* Each layout downloads only its own copy of the photo (see ProfileImage). */}
                <ProfileImage src={imageUrl} alt="Raj Vaghela" className="size-full" media="(min-width: 1024px)" sizes="(min-width: 1280px) 460px, 38vw" />
              </div>
            </section>

            <div className="desktop-portfolio-content">
              <PortfolioContent />
            </div>

            <Afterword className="portfolio-desktop-afterword" heading="h2">
              <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={profile.resume} target="_blank" rel="noreferrer">CV ↗</a>
              <a href="#top">Back to top ↑</a>
            </Afterword>
          </div>
        </div>

        <div className="portfolio-wallpaper lg:hidden">
          <div id="portfolio-mobile-photo" className="absolute inset-0">
            <ProfileImage id="portfolio-mobile-portrait" src={imageUrl} alt="" className="size-full" media="(max-width: 1023px)" sizes="100vw" />
            <div className="portfolio-wallpaper-shade" style={{ backgroundImage: wallpaperShade }} aria-hidden="true" />
          </div>

          <div className="portfolio-wallpaper-heading">
            <p className="portfolio-wallpaper-role">{profile.role}</p>
            <h1>Raj Vaghela</h1>
          </div>

          <div className="portfolio-wallpaper-actions" aria-label="Quick actions">
            <DialogButton dialog="contact"><WallpaperGlassIcon><Mail size={20} /></WallpaperGlassIcon><span>Contact</span></DialogButton>
            <DialogButton dialog="chat"><WallpaperGlassIcon><Sparkles size={20} /></WallpaperGlassIcon><span>Chat with AI</span></DialogButton>
            <a href={linkedin} target="_blank" rel="noreferrer"><WallpaperGlassIcon><Linkedin size={20} /></WallpaperGlassIcon><span>LinkedIn</span></a>
            <a href="/cv.pdf" target="_blank" rel="noreferrer"><WallpaperGlassIcon><FileText size={20} /></WallpaperGlassIcon><span>CV</span></a>
          </div>

          <MobileDrawer content={<PortfolioContent mobile />} projects={<ProjectDetails wallpaper />} />
        </div>
      </main>
    </PortfolioDialogs>
  )
}
