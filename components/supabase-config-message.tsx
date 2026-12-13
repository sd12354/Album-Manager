"use client";

import { VinylLogo } from "@/components/vinyl-logo";
import { SUPABASE_CONFIG_ERROR } from "@/lib/supabase/client";

export function SupabaseConfigMessage() {
  return (
    <div className="w-full max-w-md rounded-xl border border-amber-500/25 bg-card p-8 text-center animate-fade-in-up">
      <div className="mb-6 flex flex-col items-center">
        <VinylLogo size="lg" className="mb-3" />
      </div>
      <h1 className="font-display text-xl font-bold">Supabase is not configured</h1>
      <p className="mt-3 text-sm text-muted-foreground">{SUPABASE_CONFIG_ERROR}</p>
    </div>
  );
}
