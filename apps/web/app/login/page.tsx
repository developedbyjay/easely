"use client";

import { useRouter } from "next/navigation";
import { Shell } from "@/components/shell";
import { Button, Card, Input } from "@/components/ui";
import { useLogin } from "@/hooks/use-mutation";
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";

export default function LoginPage() {
  const login = useLogin();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(true)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await login.mutateAsync({ email, password });
    router.push("/dashboard");
  }

  return (
    <Shell>
      <main className="mx-auto flex min-h-[70vh] max-w-xl items-center px-6 py-12">
        <Card className="w-full p-8 sm:p-10">
          <h1 className="text-3xl font-semibold text-slate-950">Login</h1>
          <p className="mt-2 text-sm text-slate-500">
            Access your merchant dashboard.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
            <Button type="submit" className="w-full">
              {login.isPending ? "Signing in..." : "Login"}
            </Button>
            <div className="text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <a
                href="/register"
                className="font-medium text-slate-700 hover:underline"
              >
                Register
              </a>
            </div>
            {login.error ? (
              <p className="text-sm text-rose-600">{login.error.message}</p>
            ) : null}
          </form>
        </Card>
      </main>
    </Shell>
  );
}
