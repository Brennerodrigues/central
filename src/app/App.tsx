import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { AICard } from "./components/AICard";
import { PromptInput } from "./components/PromptInput";
import { ComparisonView } from "./components/ComparisonView";
import { ArrowLeft, Sparkles } from "lucide-react";

interface AI {
  id: string;
  name: string;
  logo: string;
  description: string;
  categories: string[];
  isAvailable: boolean;
}

const availableAIs: AI[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    logo: "💬",
    description: "Modelo de linguagem da OpenAI, especializado em conversação natural e geração de texto criativo.",
    categories: ["Texto", "Conversação", "Código"],
    isAvailable: true,
  },
  {
    id: "claude",
    name: "Claude",
    logo: "🤖",
    description: "Assistente de IA da Anthropic, focado em respostas detalhadas e análise profunda de contexto.",
    categories: ["Texto", "Análise", "Código"],
    isAvailable: true,
  },
  {
    id: "gemini",
    name: "Google Gemini",
    logo: "✨",
    description: "IA multimodal do Google, capaz de processar texto, imagens e código simultaneamente.",
    categories: ["Texto", "Imagem", "Multimodal"],
    isAvailable: true,
  },
  {
    id: "copilot",
    name: "Microsoft Copilot",
    logo: "🔷",
    description: "Assistente inteligente da Microsoft integrado com ferramentas de produtividade.",
    categories: ["Texto", "Produtividade", "Código"],
    isAvailable: true,
  },
  {
    id: "dalle",
    name: "DALL-E",
    logo: "🎨",
    description: "Gerador de imagens por IA da OpenAI, criando arte digital a partir de descrições textuais.",
    categories: ["Imagem", "Arte", "Design"],
    isAvailable: true,
  },
  {
    id: "midjourney",
    name: "Midjourney",
    logo: "🖼️",
    description: "Plataforma especializada em geração de imagens artísticas de alta qualidade.",
    categories: ["Imagem", "Arte"],
    isAvailable: true,
  },
];

export default function App() {
  const [view, setView] = useState<"home" | "compare">("home");
  const [selectedAIs, setSelectedAIs] = useState<string[]>([]);
  const [currentPrompt, setCurrentPrompt] = useState("");
  const [responses, setResponses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectAI = (aiId: string) => {
    if (selectedAIs.includes(aiId)) {
      setSelectedAIs(selectedAIs.filter(id => id !== aiId));
    } else if (selectedAIs.length < 3) {
      setSelectedAIs([...selectedAIs, aiId]);
    }
  };

  const handleCompare = () => {
    if (selectedAIs.length > 0) {
      setView("compare");
      setResponses([]);
      setCurrentPrompt("");
    }
  };

  const handleSubmitPrompt = (prompt: string) => {
    setCurrentPrompt(prompt);
    setIsLoading(true);

    const selectedAIData = availableAIs.filter(ai => selectedAIs.includes(ai.id));

    setResponses(
      selectedAIData.map(ai => ({
        aiName: ai.name,
        aiLogo: ai.logo,
        response: "",
        isLoading: true,
      }))
    );

    setTimeout(() => {
      setResponses(
        selectedAIData.map(ai => ({
          aiName: ai.name,
          aiLogo: ai.logo,
          response: getMockResponse(ai.id, prompt),
          isLoading: false,
        }))
      );
      setIsLoading(false);
    }, 2000);
  };

  const getMockResponse = (aiId: string, prompt: string): string => {
    const responses: Record<string, string> = {
      chatgpt: `Como ChatGPT, eu analiso seu prompt: "${prompt}"\n\nAqui está minha resposta otimizada para conversação natural. Posso ajudar com explicações detalhadas, geração de código, escrita criativa e muito mais. Minha força está na versatilidade e adaptação ao contexto.`,
      claude: `Analisando seu prompt: "${prompt}"\n\nComo Claude, ofereço uma análise aprofundada. Considero múltiplas perspectivas, forneço raciocínio passo a passo e mantenho um alto padrão de segurança e ética nas respostas. Minha especialidade é lidar com contextos longos e complexos.`,
      gemini: `Processando: "${prompt}"\n\nComo Gemini, integro capacidades multimodais. Posso analisar texto, código e imagens simultaneamente. Minha força está na integração com o ecossistema Google e na capacidade de processar informações de múltiplas fontes.`,
      copilot: `Resposta do Copilot para: "${prompt}"\n\nIntegrado ao Microsoft 365, ofereço suporte especializado para produtividade. Posso ajudar com documentos, análise de dados, automação de tarefas e muito mais, tudo integrado às ferramentas que você já usa.`,
      dalle: `Prompt de imagem: "${prompt}"\n\n[Imagem gerada]\n\nComo DALL-E, transformo suas descrições em arte visual. Especializado em criar imagens originais, ilustrações e conceitos visuais a partir de texto detalhado.`,
      midjourney: `Criando arte para: "${prompt}"\n\n[Arte gerada]\n\nComo Midjourney, produzo imagens artísticas de alta qualidade com foco em estética e composição. Especializado em estilos artísticos diversos e renderização fotorrealista.`,
    };

    return responses[aiId] || "Resposta não disponível.";
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Navbar />

      {view === "home" ? (
        <main className="mx-auto max-w-7xl px-8 py-12">
          <div className="mb-12 text-center">
            <div className="mb-4 flex justify-center">
              <Sparkles className="h-16 w-16 text-[#00BCD4]" />
            </div>
            <h2 className="mb-4 text-[#212121]" style={{ fontSize: '36px', fontWeight: 700 }}>
              O Hub Inteligente de IAs
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600">
              Centralize o acesso a diversas Inteligências Artificiais. Compare respostas,
              escolha a melhor IA para cada tarefa e aumente sua produtividade.
            </p>
          </div>

          <div className="mb-8 rounded-lg bg-[#00BCD4]/10 border border-[#00BCD4]/30 p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-[#212121] mb-1" style={{ fontWeight: 600 }}>
                  Modo Comparação
                </h3>
                <p className="text-sm text-gray-600">
                  Selecionadas: {selectedAIs.length} de 3 IAs máximo
                </p>
              </div>
              <button
                onClick={handleCompare}
                disabled={selectedAIs.length === 0}
                className="rounded-lg bg-[#1A237E] px-6 py-3 text-white transition-colors hover:bg-[#283593] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#00BCD4] focus:ring-offset-2"
              >
                Comparar IAs Selecionadas
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {availableAIs.map((ai) => (
              <div
                key={ai.id}
                className="relative"
                onClick={() => handleSelectAI(ai.id)}
              >
                {selectedAIs.includes(ai.id) && (
                  <div className="absolute -top-2 -right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#4CAF50] text-white shadow-lg">
                    ✓
                  </div>
                )}
                <div className={`cursor-pointer transition-all ${
                  selectedAIs.includes(ai.id) ? 'ring-2 ring-[#4CAF50] ring-offset-2' : ''
                }`}>
                  <AICard
                    name={ai.name}
                    description={ai.description}
                    logo={ai.logo}
                    categories={ai.categories}
                    isAvailable={ai.isAvailable}
                    onUse={() => {}}
                  />
                </div>
              </div>
            ))}
          </div>
        </main>
      ) : (
        <main className="mx-auto max-w-7xl px-8 py-12">
          <button
            onClick={() => {
              setView("home");
              setResponses([]);
              setCurrentPrompt("");
            }}
            className="mb-8 flex items-center gap-2 text-[#1A237E] hover:text-[#283593] transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Voltar para Seleção</span>
          </button>

          <div className="mb-8">
            <h2 className="mb-2 text-center text-[#212121]" style={{ fontSize: '28px', fontWeight: 600 }}>
              Comparação de IAs
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Comparando: {selectedAIs.map(id => availableAIs.find(ai => ai.id === id)?.name).join(", ")}
            </p>
            <PromptInput onSubmit={handleSubmitPrompt} isLoading={isLoading} />
          </div>

          <ComparisonView responses={responses} prompt={currentPrompt} />
        </main>
      )}

      <footer className="mt-16 border-t border-gray-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-8 text-center text-sm text-gray-500">
          <p>CentralAI - Projeto de Interação Humano-Computador (IHC)</p>
          <p className="mt-2">Centralize, Compare e Escolha a Melhor IA para Cada Tarefa</p>
        </div>
      </footer>
    </div>
  );
}