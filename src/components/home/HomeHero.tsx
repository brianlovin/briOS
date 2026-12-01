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
    <Section className={cn(centered && "text-center", className)}>
      <Image
        src="/img/avatar.jpg"
        alt="Brian Lovin"
        width={60}
        height={60}
        draggable={false}
        className={cn("mb-8 rounded-full select-none", centered && "mx-auto")}
      />

      <h1 id="home-title" className="text-2xl font-semibold">
        Brian Lovin
      </h1>

      <p className="text-secondary text-2xl font-semibold text-pretty">
        I&apos;m a software designer living in New York, currently making AI products at Notion.
      </p>
    </Section>
  );
}
