import type { ReactNode } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import {
  ACHIEVEMENTS_AND_LEADERSHIP,
  EDUCATION,
  EMAIL,
  LOCATION,
  PROJECTS,
  RESUME_URL,
  SOCIAL_LINKS,
  TECH_STACK,
  WORK_EXPERIENCE,
} from "./data"
import { LocalTime } from "@/components/local-time"
import { PortfolioShell } from "@/components/portfolio-shell"
import { SprayBackground } from "@/components/spray-background"

const GITHUB_URL = "https://github.com/vaishcodescape"

function ExternalLink({ href, className = "link", children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="mb-4 text-2xl font-semibold text-brand"># {children}</h2>
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="border border-white/15 bg-black/60 px-2 py-1 text-xs text-foreground/80">
          {item}
        </li>
      ))}
    </ul>
  )
}

function Card({ children }: { children: ReactNode }) {
  return <article className="border border-white/15 bg-black/60 p-4">{children}</article>
}

function Profile() {
  return (
    <>
      <div className="rounded-full border border-brand/40 p-1">
        <div className="relative h-36 w-36 overflow-hidden rounded-full md:h-40 md:w-40">
          {/* The photo is a wide shot, so zoom in on the face. */}
          <Image
            src="/profile_pic.jpeg"
            alt="Aditya Vaish"
            fill
            sizes="400px"
            className="origin-[44%_40%] scale-[2.2] object-cover"
            priority
          />
        </div>
      </div>
      <div className="text-center md:text-left">
        <h1 className="text-2xl font-semibold text-foreground">Aditya Vaish</h1>
        <p className="text-sm leading-snug text-brand/80">
          AI agents • OSS • <span className="whitespace-nowrap">Data Engineering</span>
        </p>
      </div>
    </>
  )
}

function Actions() {
  const className =
    "inline-flex items-center gap-2 border border-brand/40 bg-black/60 px-3 py-1.5 text-sm text-brand transition-colors hover:border-brand hover:text-white"
  return (
    <div className="flex gap-2">
      <ExternalLink href={GITHUB_URL} className={className}>
        github <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </ExternalLink>
      <ExternalLink href={RESUME_URL} className={className}>
        cv <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </ExternalLink>
    </div>
  )
}

function Hello() {
  return (
    <div className="space-y-6 leading-relaxed">
      <p className="text-sm text-brand/80">Hello There!</p>
      <LocalTime location={LOCATION.label} timeZone={LOCATION.timeZone} />
      <div>
        {WORK_EXPERIENCE.map((job) => (
          <p key={job.id}>
            <strong className="font-semibold">
              {job.end === "Present" ? "" : "prev-"}
              {job.title}
            </strong>{" "}
            @{" "}
            {job.via ? (
              <>
                <ExternalLink href={job.via.link}>{job.via.name}</ExternalLink> by{" "}
              </>
            ) : null}
            <ExternalLink href={job.link}>{job.company}</ExternalLink>
          </p>
        ))}
      </div>
      <p>
        curious what I am building? check here{" "}
        <ExternalLink href={GITHUB_URL}>[github]</ExternalLink>
      </p>
      <p>
        ICT @{" "}
        <ExternalLink href="https://www.daiict.ac.in/">Dhirubhai Ambani University</ExternalLink>
      </p>
    </div>
  )
}

function About() {
  return (
    <>
      <div className="mb-8">
        <Heading>education</Heading>
        <Card>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="font-semibold">{EDUCATION.school}</h3>
            <p className="shrink-0 text-xs text-foreground/60">{EDUCATION.graduation}</p>
          </div>
          <p className="text-sm text-foreground/75">{EDUCATION.degree}</p>
          <p className="mb-3 text-sm text-foreground/60">{EDUCATION.location}</p>
          <Tags items={EDUCATION.coursework} />
        </Card>
      </div>
      <Heading>achievements &amp; leadership</Heading>
      <ul className="list-disc space-y-3 pl-5 leading-relaxed marker:text-brand">
        {ACHIEVEMENTS_AND_LEADERSHIP.map((achievement) => (
          <li key={achievement.uid}>
            <strong className="font-semibold">{achievement.title}</strong>{" "}
            <span className="text-sm text-foreground/60">({achievement.date})</span>
            <p className="text-sm text-foreground/75">{achievement.description}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Heading>connect</Heading>
        <p>
          reach out at{" "}
          <a href={`mailto:${EMAIL}`} className="link">
            {EMAIL}
          </a>
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          {SOCIAL_LINKS.map((social) => (
            <ExternalLink key={social.label} href={social.link}>
              [{social.label.toLowerCase()}]
            </ExternalLink>
          ))}
        </div>
      </div>
    </>
  )
}

function Skills() {
  return (
    <>
      <Heading>skills</Heading>
      <div className="grid gap-6 sm:grid-cols-2">
        {TECH_STACK.map(({ category, technologies }) => (
          <div key={category}>
            <h3 className="mb-2 text-sm font-medium">{category.toLowerCase()}</h3>
            <Tags items={technologies} />
          </div>
        ))}
      </div>
    </>
  )
}

function Projects() {
  return (
    <>
      <Heading>projects</Heading>
      <div className="space-y-3">
        {PROJECTS.map((project) => (
          <Card key={project.id}>
            <h3 className="font-semibold">
              {project.link ? (
                <ExternalLink
                  href={project.link}
                  className="flex items-center justify-between gap-4 transition-colors hover:text-brand"
                >
                  {project.name}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                </ExternalLink>
              ) : (
                project.name
              )}
            </h3>
            <p className="mb-3 mt-1 text-sm leading-relaxed text-foreground/75">{project.description}</p>
            <Tags items={project.tags} />
          </Card>
        ))}
      </div>
    </>
  )
}

function Experience() {
  return (
    <>
      <Heading>experience</Heading>
      <div className="space-y-3">
        {WORK_EXPERIENCE.map((job) => (
          <Card key={job.id}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="font-semibold">{job.title}</h3>
              <p className="shrink-0 text-xs tabular-nums text-foreground/60">
                {job.start} - {job.end}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 text-sm text-brand">
              {job.via ? (
                <>
                  <ExternalLink
                    href={job.via.link}
                    className="inline-flex items-center gap-1 text-sm text-brand transition-colors hover:text-white"
                  >
                    {job.via.name}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </ExternalLink>
                  <span>by</span>
                </>
              ) : null}
              <ExternalLink
                href={job.link}
                className="inline-flex items-center gap-1 text-sm text-brand transition-colors hover:text-white"
              >
                {job.company}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ExternalLink>
            </div>
            <ul className="my-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/75 marker:text-brand">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <Tags items={job.tags} />
          </Card>
        ))}
      </div>
    </>
  )
}

export default function Home() {
  return (
    <>
      <SprayBackground />
      <PortfolioShell
        profile={<Profile />}
        actions={<Actions />}
        sections={[
          { id: "hello", label: "~/", content: <Hello /> },
          { id: "about", label: "about", content: <About /> },
          { id: "skills", label: "skills", content: <Skills /> },
          { id: "projects", label: "projects", content: <Projects /> },
          { id: "experience", label: "experience", content: <Experience /> },
        ]}
      />
    </>
  )
}
