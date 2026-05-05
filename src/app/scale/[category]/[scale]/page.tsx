import { getScaleById, getCategoryById, SCALES } from "@/lib/data/scales";
import type { ScaleDefinition, ScaleCategory } from "@/lib/data/scales";
import { notFound } from "next/navigation";
import ScaleDetailClient from "./ScaleDetailClient";

export default async function ScaleDetailPage({
  params,
}: {
  params: Promise<{ category: string; scale: string }>;
}) {
  const resolvedParams = await params;
  const scale = getScaleById(resolvedParams.scale);
  const category = getCategoryById(resolvedParams.category);

  if (!scale || !category) {
    notFound();
  }

  return <ScaleDetailClient scale={scale} category={category} />;
}

export function generateStaticParams() {
  return SCALES.map((scale) => ({
    category: scale.category,
    scale: scale.id,
  }));
}
