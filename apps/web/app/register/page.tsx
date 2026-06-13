"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, Card, Input } from "@/components/ui";
import { useRegister } from "@/hooks/use-mutation";
import { Shell } from "@/components/shell";
import { Eye, EyeClosed } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const register = useRegister();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [visible, setVisible] = useState(true);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await register.mutateAsync({ name, email, password, confirmPassword });
    router.push("/dashboard");
  }

  useEffect(() => {
    if ([name, email, password, confirmPassword].some((field) => !field)) {
      setError("All fields are required");
    } else if (password && confirmPassword && password !== confirmPassword) {
      setError("Passwords do not match");
    } else {
      setError(null);
    }
  }, [password, confirmPassword]);
  return (
    <Shell>
      <main className="mx-auto flex min-h-[70vh] max-w-xl items-center px-6 py-12">
        <Card className="w-full p-8 sm:p-10">
          <h1 className="text-3xl font-semibold text-slate-950">
            Create account
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Start generating storefronts from prompts.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <Input
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="flex items-center gap-2 rounded-2xl border border-[color:var(--panel-border)] bg-white/90 px-3">
              <Input
                placeholder="Password"
                className="border-0 bg-transparent px-0 focus:border-transparent focus:ring-0"
                type={visible ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {visible ? (
                <Eye
                  onClick={() => setVisible(false)}
                  className="h-5 w-5 cursor-pointer text-slate-400"
                />
              ) : (
                <EyeClosed
                  onClick={() => setVisible(true)}
                  className="h-5 w-5 cursor-pointer text-slate-400"
                />
              )}
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-[color:var(--panel-border)] bg-white/90 px-3">
              <Input
                placeholder="Confirm Password"
                className="border-0 bg-transparent px-0 focus:border-transparent focus:ring-0"
                type={visible ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {visible ? (
                <Eye
                  onClick={() => setVisible(false)}
                  className="h-5 w-5 cursor-pointer text-slate-400"
                />
              ) : (
                <EyeClosed
                  onClick={() => setVisible(true)}
                  className="h-5 w-5 cursor-pointer text-slate-400"
                />
              )}
            </div>
            <Button
              className={`w-full ${error ? "bg-slate-200 text-slate-500 shadow-none" : ""}`}
              disabled={!!error}
              type="submit"
            >
              {register.isPending ? "Creating account..." : "Register"}
            </Button>
            {register.error || error ? (
              <p className="text-sm text-rose-600">
                {register.error?.message || error}
              </p>
            ) : null}
          </form>
        </Card>
      </main>
    </Shell>
  );
}
