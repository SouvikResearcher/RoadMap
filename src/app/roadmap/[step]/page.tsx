import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StepLesson } from "@/components/learning/step-lesson";
import { steps } from "@/data/roadmap";

type Props = { params: Promise<{ step: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => steps.map((s) => ({ step: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { step: slug } = await params;
  const step = steps.find((s) => s.slug === slug);
  return step ? { title: `Step ${step.number}: ${step.title}`, description: step.summary } : {};
}

export default async function StepPage({ params }: Props) {
  const { step: slug } = await params;
  const step = steps.find((s) => s.slug === slug);
  if (!step) notFound();
  return <StepLesson key={step.number} number={step.number} />;
}
