// store generation modal
import confetti from "canvas-confetti";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link"; // Added Next.js Link
import {
  Store,
  Sparkles,
  Server,
  LineChart,
  ShoppingCart,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import { apiClient } from "@/lib/request";
import { useAuthStore } from "@/store/auth-store";
import { useStoreBuilder } from "@/store/store-builder";
import { GenerationJobResponse } from "@/lib/types";
import { toast } from "sonner";
import { Button } from "../ui";

const loadingSteps = [
  { text: "Initializing generation engine...", icon: Server },
  { text: "Designing Easely layout...", icon: Store },
  { text: "Stocking virtual shelves...", icon: ShoppingCart },
  { text: "Configuring business analytics...", icon: LineChart },
  { text: "Applying final polish...", icon: Sparkles },
];

export function StoreGenerationModal({
  isOpen,
  jobId,
  onComplete,
}: {
  isOpen: boolean;
  jobId?: string | null;
  onComplete?: (storeId?: string | null) => void;
}) {
  const hasFiredConfetti = useRef(false);
  const [prompt, setPrompt] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const [isCompleted, setIsCompleted] = useState(false);
  const [generatedStoreId, setGeneratedStoreId] = useState<string | null>(null);
  // New state to hold the slug for the URL
  const [generatedStoreSlug, setGeneratedStoreSlug] = useState<string | null>(
    null,
  );

  const token = useAuthStore((s) => s.token);
  const setActiveStoreId = useStoreBuilder((s) => s.setActiveStoreId);

  useEffect(() => {
    setPrompt(null);
    setErrorMessage(null);
    setProgress(0);
    setIsCompleted(false);
    setGeneratedStoreId(null);
    setGeneratedStoreSlug(null);
    hasFiredConfetti.current = false;
  }, [jobId]);

  useEffect(() => {
    if (!jobId) return;

    let stopped = false;
    let statusIntervalId: NodeJS.Timeout;
    let progressIntervalId: NodeJS.Timeout;
    let completedTimeout: NodeJS.Timeout;

    const fetchStatus = async () => {
      try {
        const res = await apiClient.get<{ data: GenerationJobResponse }>(
          `/store/generation/${jobId}/status?_t=${Date.now()}`,
          token ?? undefined,
        );

        if (stopped) return;

        const d = res.data;
        setPrompt(d.prompt ?? null);
        setErrorMessage(d.errorMessage ?? null);

        if (d.status === "completed") {
          clearInterval(statusIntervalId);
          clearInterval(progressIntervalId);
          setProgress(100);

          const store: { data: { slug: string | null } } = await apiClient.get(
            `/store/${d.storeId}/get-by-id`,
            token ?? undefined,
          );

          completedTimeout = setTimeout(() => {
            setIsCompleted(true);
            setGeneratedStoreId(d.storeId ?? null);

            setGeneratedStoreSlug(store.data.slug ?? null);

            if (!hasFiredConfetti.current) {
              hasFiredConfetti.current = true;
              fireConfetti();
            }
          }, 500);

          return;
        }

        if (d.status === "failed") {
          clearInterval(statusIntervalId);
          clearInterval(progressIntervalId);
          setProgress(100);
          toast.error(d.errorMessage ?? "Failed to generate store");
          onComplete?.(null);
          return;
        }
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to fetch job status",
        );
      }
    };

    progressIntervalId = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return 95;
        return prev + 1;
      });
    }, 50);

    fetchStatus();
    statusIntervalId = setInterval(fetchStatus, 2000);

    return () => {
      stopped = true;
      clearInterval(statusIntervalId);
      clearInterval(progressIntervalId);
      clearTimeout(completedTimeout);
    };
  }, [jobId, token, onComplete]);

  const fireConfetti = () => {
    const duration = 1200;
    const end = Date.now() + duration;
    const colors = ["#0f766e", "#14b8a6", "#5eead4"];

    (function frame() {
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  const stepIndex = Math.min(
    Math.floor(progress / 20),
    loadingSteps.length - 1,
  );
  const currentText = jobId
    ? loadingSteps[stepIndex].text
    : "Starting generation...";
  const CurrentIcon = loadingSteps[stepIndex].icon;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed min-h-full inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white p-8 shadow-2xl"
          >
            <AnimatePresence mode="wait">
              {!isCompleted ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* ... (Loading state remains unchanged) ... */}
                  <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 rounded-full bg-emerald-100/60"
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <CurrentIcon className="h-10 w-10 text-emerald-600" />
                    </motion.div>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">
                    Generating Storefront
                  </h3>
                  <div className="h-6 w-full overflow-hidden">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="text-sm font-medium text-gray-500"
                    >
                      {currentText}
                    </motion.div>
                  </div>
                  <div className="mt-8 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      className="h-full rounded-full bg-emerald-600"
                      animate={{ width: `${progress}%` }}
                      transition={{ ease: "linear" }}
                    />
                  </div>
                  <div className="mt-2 text-xs font-semibold text-gray-400">
                    {progress}%
                  </div>
                  {prompt && (
                    <div className="mt-3 text-xs text-slate-500">{`"${prompt}"`}</div>
                  )}
                  {errorMessage && (
                    <div className="mt-3 text-xs text-rose-600">
                      {errorMessage}
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">
                    <CheckCircle className="h-12 w-12 text-emerald-600" />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold text-gray-900">
                    Store Created!
                  </h3>
                  <p className="mb-8 text-sm text-gray-500">
                    Your brand new storefront is ready. You can now jump in and
                    start customizing your layout, tweaking products, and
                    setting up your brand.
                  </p>

                  <Link
                    href={`/store/${generatedStoreSlug}`}
                    className="w-full"
                    onClick={() => onComplete?.(generatedStoreId)}
                  >
                    <Button className="w-full">
                      View My Store
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    </Link>
                      <Button

                      className="mt-3 w-full"
                      onClick={() => onComplete?.(generatedStoreId)}
                    >
                     Manage Store
                    </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
