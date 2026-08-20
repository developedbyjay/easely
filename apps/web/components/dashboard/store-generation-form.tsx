// store generation form
"use client";

import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button, Card, Textarea } from "../ui";
import { useGenerateStore } from "@/hooks/use-mutation";
import { StoreGenerationModal } from "./store-generation-modal";
import { useStoreBuilder } from "@/store/store-builder";
import { useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/hooks/query-keys";
import { toast } from "sonner";
import { examplePrompts } from "@/lib/utils";

export function StoreGenerationForm() {
  const [prompt, setPrompt] = useState("");
  const [lastPromptIndex, setLastPromptIndex] = useState(-1);
  const [jobId, setJobId] = useState<string | null>(null);
  const setActiveStoreId = useStoreBuilder((s) => s.setActiveStoreId);
  const [buttonClicked, setButtonClicked] = useState(false);

  const generate = useGenerateStore();
  const queryClient = useQueryClient();

  function setExamplePrompt() {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * examplePrompts.length);
    } while (newIndex === lastPromptIndex && examplePrompts.length > 1);

    setLastPromptIndex(newIndex);
    setPrompt(examplePrompts[newIndex]);
  }

  async function handleGenerate() {
    try {
      setButtonClicked(true);
      const response = await generate.mutateAsync(prompt);
      const jid = response.data.jobId ?? null;
      if (jid) setJobId(jid);
    } catch (err) {
      setButtonClicked(false);
      toast.error("Failed to generate store. Please try again.");
    }
  }

  return (
    <>
      <Card className="p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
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
              className="mt-2 text-sm font-medium text-emerald-700 hover:underline"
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
          placeholder="I sell human hair, wigs and frontals in Ikeja. Build me a store for working class ladies in Lagos, black and gold colours, classy feel, prices in naira and a WhatsApp order button."
        />
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            Tip: mention store style, audience, niche, and region for stronger
            blueprints.
          </p>
          <Button
            onClick={() => handleGenerate()}
            disabled={generate.isPending || prompt.length < 10}
          >
            {generate.isPending ? "Generating...." : "Generate Store"}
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

      {/* Conditionally render the modal OVER the existing UI */}
      {buttonClicked && (
        <StoreGenerationModal
          isOpen={buttonClicked}
          jobId={jobId}
          onComplete={async (storeId) => {
            setJobId(null);
            setButtonClicked(false);
            if (storeId) {
              setActiveStoreId(storeId);
            }
            setPrompt("");
            await queryClient.invalidateQueries({ queryKey: queryKeys.stores });
          }}
        />
      )}
    </>
  );
}
