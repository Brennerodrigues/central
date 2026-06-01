import { CheckCircle2, ExternalLink } from "lucide-react";

interface AICardProps {
  name: string;
  description: string;
  logo: string;
  categories: string[];
  isAvailable?: boolean;
  onUse: () => void;
}

export function AICard({ name, description, logo, categories, isAvailable = true, onUse }: AICardProps) {
  return (
    <div className="group relative flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-[#00BCD4]">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
            <span className="text-2xl">{logo}</span>
          </div>
          <div>
            <h3 className="text-[#212121]" style={{ fontWeight: 600 }}>{name}</h3>
            {isAvailable && (
              <div className="flex items-center gap-1 text-sm text-[#4CAF50]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Disponível</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-600 line-clamp-2">{description}</p>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <span
            key={category}
            className="rounded-full bg-[#F5F5F5] px-3 py-1 text-xs text-[#212121]"
          >
            {category}
          </span>
        ))}
      </div>

      <button
        onClick={onUse}
        className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-[#1A237E] px-4 py-2 text-white transition-colors hover:bg-[#283593] focus:outline-none focus:ring-2 focus:ring-[#00BCD4] focus:ring-offset-2"
        aria-label={`Usar ${name}`}
      >
        <span>Usar Agora</span>
        <ExternalLink className="h-4 w-4" />
      </button>
    </div>
  );
}
