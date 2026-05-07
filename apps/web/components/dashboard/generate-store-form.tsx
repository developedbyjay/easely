"use client";

import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button, Card, Textarea } from "../ui";
import { useGenerateStore } from "@/hooks/use-mutation";

export function GenerateStoreForm() {
  const [prompt, setPrompt] = useState("");
  const [lastPromptIndex, setLastPromptIndex] = useState(-1);
  const generate = useGenerateStore();

  const examplePrompts = [
    "Create a premium skincare store for women in Lagos with a soft pink and charcoal palette, elegant tone, and curated hero copy.",
    "Generate a trendy streetwear store targeting Gen Z in New York, featuring bold colors, edgy typography, and a vibrant, urban vibe.",
    "Design a minimalist home decor store for eco-conscious consumers in Berlin, using earthy tones, clean lines, and a calm, inviting atmosphere.",
    "Build a high-end tech gadget store for professionals in Tokyo, with a sleek black and silver color scheme, futuristic design elements, and concise, informative copy.",
  ];

  function setExamplePrompt() {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * examplePrompts.length);
    } while (newIndex === lastPromptIndex && examplePrompts.length > 1);

    setLastPromptIndex(newIndex);
    setPrompt(examplePrompts[newIndex]);
  }

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-indigo-100 p-3 text-indigo-700">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-950">
            Generate a store from a prompt
          </h3>
          <p className="text-sm text-slate-500">
            Describe the brand, audience, mood, and product niche. The AI will
            create the store blueprint and seed products.
          </p>
          <button
            className="mt-2 text-sm text-indigo-600 hover:underline"
            onClick={() => setExamplePrompt()}
          >
            Try example prompt
          </button>
        </div>
      </div>
      <Textarea
        rows={6}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Create a premium skincare store for women in Lagos with a soft pink and charcoal palette, elegant tone, and curated hero copy."
      />
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          Tip: mention store style, audience, niche, and region for stronger
          blueprints.
        </p>
        <Button
          onClick={() => generate.mutate({ prompt })}
          disabled={generate.isPending || prompt.length < 10}
        >
          {generate.isPending ? "Generating..." : "Generate Store"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
      {generate.isSuccess ? (
        <p className="mt-4 text-sm text-emerald-600">
          Store draft created. Select it from the list to customize it.
        </p>
      ) : null}
      {generate.error ? (
        <p className="mt-4 text-sm text-rose-600">{generate.error.message}</p>
      ) : null}
    </Card>
  );
}
