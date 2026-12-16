import type { ReactNode } from "react"
import { profile } from "@/lib/profile"

type AfterwordProps = {
  className: string
  /** h3 inside the mobile drawer (its title is the h2); h2 on the desktop page. */
  heading: "h2" | "h3"
  /** The closing links; each layout adds its own "back to top". */
  children: ReactNode
}

// The closing scene shared by the mobile drawer and the desktop page.
export function Afterword({ className, heading: Heading, children }: AfterwordProps) {
  return (
    <footer className={className} aria-label="Afterword and contact">
      <div className="portfolio-finale-topline"><span>AN AFTERWORD</span><span>RV / 01</span></div>
      <Heading>The next good idea<br />starts with <em>hello.</em></Heading>
      <p className="portfolio-finale-message">I build things, ask questions, and enjoy good conversations. Have one in mind?</p>
      <a className="portfolio-finale-cta" href={`mailto:${profile.email}?subject=Hello%20Raj`}>
        <span>Start a conversation</span><span aria-hidden="true">↗</span>
      </a>
      <nav className="portfolio-finale-bottom" aria-label="Closing links">{children}</nav>
      <div className="portfolio-finale-signoff">
        <span>{profile.location.toUpperCase()}</span>
        <strong aria-label="Raj">raj.</strong>
      </div>
    </footer>
  )
}
