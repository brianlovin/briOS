import Image from "next/image";

import { Section } from "@/components/shared/ListComponents";
import { cn } from "@/lib/utils";

export function HomeHero({
  centered = false,
  className,
}: {
  centered?: boolean;
  className?: string;
}) {
  return (
    <Section
      className={cn(centered && "items-center gap-0 text-center font-sans antialiased", className)}
    >
      <Image
        src="/img/avatar.jpg"
        alt="Brian Lovin"
        width={60}
        height={60}
        draggable={false}
        className={cn(
          "rounded-full select-none",
          centered ? "mb-3" : "mb-8",
          centered && "mx-auto",
        )}
      />

      <h1
        id="home-title"
        className={cn(
          centered
            ? "text-primary font-sans text-[15px] leading-tight font-medium tracking-[-0.011em] antialiased"
            : "text-2xl font-semibold",
        )}
      >
        Brian Lovin
      </h1>

      <p
        className={cn(
          centered
            ? "text-secondary mt-1 max-w-[22rem] font-sans text-[15px] leading-snug font-medium tracking-[-0.011em] text-balance antialiased"
            : "text-secondary text-2xl font-semibold text-pretty",
        )}
      >
        I&apos;m a software designer living in New York, currently making AI products at Notion.
      </p>
    </Section>
  );
}
