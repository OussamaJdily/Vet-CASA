import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CaseStudy } from "@/components/work/CaseStudy"
import { getNextProject, getProject, projects } from "@/lib/projects"
import { pageMeta } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  return pageMeta(`${project.name} — Case Study by Kringle`, project.summary, `/work/${project.slug}`, project.cover)
}

export default async function CasePage({ params }: Props) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  return <CaseStudy key={project.slug} project={project} next={getNextProject(project.slug)} />
}
