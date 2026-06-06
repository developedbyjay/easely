"use client";

import { useRouter } from "next/navigation";
import { Shell } from "@/components/shell";
import { Button, Card, Input } from "@/components/ui";
import { useLogin } from "@/hooks/use-mutation";
import React, { useEffect } from "react";

export default function LoginPage() {
  const login = useLogin();
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  // Prefill credentials for easier testing during development
  // useEffect(() => {
  //   setEmail("okegbemijoshua7@gmail.com");
  //   setPassword("Developed@1");
  // }, []);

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
            <Input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" className="w-full">
              {login.isPending ? "Signing in..." : "Login"}
            </Button>
            {login.error ? (
              <p className="text-sm text-rose-600">{login.error.message}</p>
            ) : null}
          </form>
        </Card>
      </main>
    </Shell>
  );
}
