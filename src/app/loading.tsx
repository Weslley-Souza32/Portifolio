import { Container } from "@/components/layout/container";

export default function Loading() {
  return (
    <main className="min-h-screen py-10">
      <Container>
        <div className="shell rounded-[32px] p-8 md:p-12">
          <div className="space-y-4">
            <div className="h-6 w-32 animate-pulse rounded-full bg-white/10" />
            <div className="h-14 w-full max-w-2xl animate-pulse rounded-2xl bg-white/10" />
            <div className="h-24 w-full max-w-3xl animate-pulse rounded-3xl bg-white/10" />
          </div>
        </div>
      </Container>
    </main>
  );
}
