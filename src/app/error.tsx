"use client";

import { useEffect } from "react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center py-10">
      <Container>
        <div className="shell rounded-[32px] p-8 md:p-12">
          <p className="eyebrow">Algo saiu do esperado</p>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Houve uma falha ao carregar a experiencia.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
            A base do portfolio ja preve estado de erro para suportar integracoes
            futuras com seguranca.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-200"
            >
              Tentar novamente
            </button>
            <ButtonLink href="/" variant="secondary">
              Voltar para o inicio
            </ButtonLink>
          </div>
        </div>
      </Container>
    </main>
  );
}
