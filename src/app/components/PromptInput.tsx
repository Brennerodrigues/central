import { Send, Paperclip, Loader2 } from "lucide-react";
import { useState } from "react";

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isLoading?: boolean;
}

export function PromptInput({ onSubmit, isLoading = false }: PromptInputProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onSubmit(prompt);
      setPrompt("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto">
      <div className="relative flex items-center gap-2 rounded-lg border-2 border-gray-200 bg-white p-3 shadow-sm transition-colors focus-within:border-[#00BCD4] focus-within:ring-2 focus-within:ring-[#00BCD4]/20">
        <button
          type="button"
          className="flex-shrink-0 rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-[#1A237E] transition-colors"
          aria-label="Anexar arquivo"
        >
          <Paperclip className="h-5 w-5" />
        </button>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Digite seu prompt aqui... Como posso ajudar você a escolher a melhor IA hoje?"
          className="flex-1 resize-none bg-transparent text-[#212121] placeholder:text-gray-400 focus:outline-none"
          rows={1}
          style={{
            minHeight: '40px',
            maxHeight: '200px'
          }}
          onInput={(e) => {
            const target = e.target as HTMLTextAreaElement;
            target.style.height = 'auto';
            target.style.height = target.scrollHeight + 'px';
          }}
        />

        <button
          type="submit"
          disabled={!prompt.trim() || isLoading}
          className="flex-shrink-0 rounded-lg bg-[#1A237E] p-2 text-white transition-all hover:bg-[#283593] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#00BCD4] focus:ring-offset-2"
          aria-label="Enviar prompt"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Send className="h-5 w-5" />
          )}
        </button>
      </div>

      <p className="mt-2 text-center text-xs text-gray-500">
        Dica: Seja específico sobre sua necessidade para obter melhores resultados
      </p>
    </form>
  );
}
