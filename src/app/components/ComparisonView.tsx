import { Loader2 } from "lucide-react";

interface AIResponse {
  aiName: string;
  aiLogo: string;
  response: string;
  isLoading?: boolean;
}

interface ComparisonViewProps {
  responses: AIResponse[];
  prompt: string;
}

export function ComparisonView({ responses, prompt }: ComparisonViewProps) {
  if (responses.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="mb-6 rounded-lg bg-white p-4 shadow-sm border border-gray-200">
        <h3 className="text-sm text-gray-500 mb-2">Prompt:</h3>
        <p className="text-[#212121]">{prompt}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {responses.map((response, index) => (
          <div
            key={index}
            className="flex flex-col rounded-lg border border-gray-200 bg-white shadow-sm"
          >
            <div className="border-b border-gray-200 bg-[#F5F5F5] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{response.aiLogo}</span>
                <h4 className="text-[#212121]" style={{ fontWeight: 600 }}>
                  {response.aiName}
                </h4>
              </div>
            </div>

            <div className="flex-1 p-6">
              {response.isLoading ? (
                <div className="flex flex-col items-center justify-center py-12 gap-3">
                  <Loader2 className="h-8 w-8 animate-spin text-[#00BCD4]" />
                  <p className="text-sm text-gray-500">Processando resposta...</p>
                </div>
              ) : (
                <div className="prose prose-sm max-w-none">
                  <p className="text-[#212121] whitespace-pre-wrap">{response.response}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
