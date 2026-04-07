import { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type SurfaceCardProps = ComponentPropsWithoutRef<"div">;

export function SurfaceCard({ className, ...props }: SurfaceCardProps) {
  return (
    <div
      className={cn(
        "shell rounded-3xl p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
      {...props}
    />
  );
}
