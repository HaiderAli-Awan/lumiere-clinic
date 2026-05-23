import { Container } from "@/components/shared/container";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/animated-section";
import { cn } from "@/lib/utils";

const defaultStats = [
  { value: "12k+", label: "Patients treated" },
  { value: "20+", label: "Years of excellence" },
  { value: "4.98", label: "Average rating" },
  { value: "60+", label: "Treatments offered" },
];

interface StatsProps {
  stats?: { value: string; label: string }[];
  variant?: "light" | "dark";
}

export function Stats({ stats = defaultStats, variant = "light" }: StatsProps) {
  return (
    <section
      className={cn(
        "py-16 md:py-20",
        variant === "light" ? "bg-ivory" : "bg-navy text-ivory"
      )}
    >
      <Container>
        <StaggerContainer
          staggerChildren={0.08}
          className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8"
        >
          {stats.map((s) => (
            <StaggerItem
              key={s.label}
              className="text-center border-r last:border-r-0 lg:border-r border-navy/10 [&:nth-child(even)]:border-r-0 lg:[&:nth-child(even)]:border-r"
            >
              <p
                className={cn(
                  "font-display text-4xl md:text-5xl lg:text-6xl leading-none tracking-tight",
                  variant === "light" ? "text-navy" : "text-ivory"
                )}
              >
                {s.value}
              </p>
              <p
                className={cn(
                  "mt-3 text-xs uppercase tracking-[0.2em]",
                  variant === "light" ? "text-navy/55" : "text-ivory/55"
                )}
              >
                {s.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
