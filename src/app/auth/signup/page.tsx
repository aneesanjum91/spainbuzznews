"use client";

import { Suspense, useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Loader2, LockKeyhole, ShieldCheck } from "lucide-react";

function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Ingresa tu nombre completo.");
      return;
    }

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });
      const body = (await response.json().catch(() => null)) as
        | { error?: string }
        | null;

      if (!response.ok) {
        setError(body?.error ?? "No se pudo crear la cuenta.");
        setLoading(false);
        return;
      }

      const result = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
        callbackUrl: "/dashboard",
      });

      if (result?.error) {
        setError("La cuenta fue creada, pero no pudo iniciar sesión automáticamente.");
        setLoading(false);
        return;
      }

      window.location.href = result?.url ?? "/dashboard";
    } catch {
      setError("No se pudo conectar con el servidor.");
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <h1 className="!m-0 !text-4xl !font-black !tracking-tight !text-white">Crear cuenta</h1>
        <p className="mt-3 text-sm text-zinc-400">Accede a Darpan y empieza a gestionar tus artículos.</p>
      </div>

      {error ? (
        <div className="mb-5 rounded-lg border border-red-900/60 bg-red-950/50 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
            Nombre completo
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Tu nombre"
            required
            autoComplete="name"
            className="h-12 w-full rounded-lg border border-[#24272b] bg-[#111214] px-4 text-sm text-white outline-none placeholder:text-zinc-600 transition focus:border-[#009eed] focus:ring-2 focus:ring-[#009eed]/20"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
            Correo electrónico
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="nombre@darpan.com"
            required
            autoComplete="email"
            className="h-12 w-full rounded-lg border border-[#24272b] bg-[#111214] px-4 text-sm text-white outline-none placeholder:text-zinc-600 transition focus:border-[#009eed] focus:ring-2 focus:ring-[#009eed]/20"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="password" className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
              Contraseña
            </label>
            <span className="text-[11px] text-zinc-500">Mínimo 8 caracteres</span>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              required
              minLength={8}
              autoComplete="new-password"
              className="h-12 w-full rounded-lg border border-[#24272b] bg-[#111214] px-4 pr-12 text-sm text-white outline-none placeholder:text-zinc-600 transition focus:border-[#009eed] focus:ring-2 focus:ring-[#009eed]/20"
            />
            <button
              type="button"
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              onClick={() => setShowPassword((current) => !current)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-zinc-500 transition hover:text-white"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#009eed] text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,158,237,0.28)] transition hover:bg-[#008bd1] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              Crear cuenta <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        ¿Ya tienes una cuenta?{" "}
        <Link href="/auth/signin" className="font-bold text-[#009eed] transition hover:text-white">
          Iniciar sesión
        </Link>
      </p>

      <div className="mt-8 flex items-center justify-center gap-2 border-t border-[#1f2024] pt-5 text-xs text-zinc-500">
        <ShieldCheck className="h-4 w-4 text-[#009eed]" />
        <span>Credenciales protegidas y cifradas</span>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <main className="min-h-screen w-full bg-[#060608] text-white lg:grid lg:grid-cols-[1fr_520px]">
      <section className="relative hidden overflow-hidden bg-[radial-gradient(circle_at_25%_20%,rgba(0,158,237,0.16),transparent_32%),linear-gradient(135deg,#070809,#111827)] lg:flex lg:flex-col lg:justify-center lg:px-16 xl:px-24">
        <div className="absolute right-[-180px] top-[-220px] h-[560px] w-[560px] rounded-full border border-[#009eed]/10" />
        <div className="absolute bottom-[-260px] left-[-220px] h-[620px] w-[620px] rounded-full bg-[#009eed]/5 blur-[100px]" />

        <Link href="/" className="absolute left-16 top-10 flex items-center xl:left-24">
          <img
            src="/images/uploads/2019/09/logo-light-1.png"
            alt="Darpan"
            className="h-9 w-auto"
          />
        </Link>

        <div className="relative z-10 max-w-xl">
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl border border-[#009eed]/30 bg-[#009eed]/10">
            <LockKeyhole className="h-6 w-6 text-[#009eed]" />
          </div>
          <h2 className="!m-0 max-w-xl !text-5xl !font-black !leading-[1.08] !tracking-tight !text-white">
            La actualidad,<br />
            <span className="text-[#009eed]">desde tu redacción.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-zinc-400">
            Únete a Darpan para crear, revisar y publicar las noticias que importan a nuestra comunidad.
          </p>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-8 lg:border-l lg:border-[#1f2024]">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-10 flex justify-center lg:hidden">
            <img
              src="/images/uploads/2019/09/logo-light-1.png"
              alt="Darpan"
              className="h-8 w-auto"
            />
          </Link>
          <Suspense fallback={<div className="text-sm text-zinc-500">Cargando formulario...</div>}>
            <SignupForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
