import ScaleCard from "@/components/ScaleCard";
import {
  getCategoryById,
  getScalesByCategory,
  SCALE_CATEGORIES,
} from "@/lib/data/scales";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const resolvedParams = await params;
  const category = getCategoryById(resolvedParams.category);
  if (!category) {
    notFound();
  }

  const scales = getScalesByCategory(resolvedParams.category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline mb-6"
      >
        ← Kembali ke Beranda
      </Link>

      <div className="text-center mb-10">
        <span className="text-5xl mb-4 block">{category.icon}</span>
        <h1 className="text-3xl md:text-4xl font-bold text-zinc-800 dark:text-zinc-100">
          Scale {category.name}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mt-2">{category.description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {scales.map((scale) => (
          <ScaleCard key={scale.id} scale={scale} />
        ))}
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return SCALE_CATEGORIES.map((cat) => ({
    category: cat.id,
  }));
}
