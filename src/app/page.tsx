import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import Link from "next/link";

import { HomeHero } from "@/components/home/HomeHero";
import { ProjectsList } from "@/components/home/ProjectsList";
import { ChevronRight } from "@/components/icons/ChevronRight";
import { GitHubIcon, XIcon, YouTubeIcon } from "@/components/icons/SocialIcons";
import {
  List,
  ListItem,
  ListItemLabel,
  Section,
  SectionHeading,
} from "@/components/shared/ListComponents";
import { isMinimalHomepageEnabled } from "@/config/flags";
import { serializeJsonLd } from "@/lib/json-ld";
import { createMetadata, createPersonJsonLd, SITE_CONFIG } from "@/lib/metadata";
import { isPlaceholderNotionBuild } from "@/lib/notion";
import { getAllWritingPosts, recentWritingLinks } from "@/lib/writing";

export const metadata: Metadata = createMetadata({
  title: "Brian Lovin",
  description:
    "Brian Lovin is a software designer living in New York, currently designing AI products at Notion.",
  path: "/",
  rss: `${SITE_CONFIG.url}/writing/rss.xml`,
});

export default function Home() {
  const personJsonLd = createPersonJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
      />
      {isMinimalHomepageEnabled() ? <MinimalHome /> : <FullHome />}
    </>
  );
}

function MinimalHome() {
  return (
    <div className="flex min-h-svh w-full flex-1 items-end px-6 pb-8 font-sans antialiased sm:px-10 sm:pb-10">
      <p className="text-secondary max-w-[22rem] text-left font-sans text-[15px] leading-snug font-medium tracking-[-0.011em] text-pretty antialiased">
        I&apos;m a software designer living in New York, currently making AI products at Notion.
      </p>
    </div>
  );
}

function FullHome() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="text-primary mx-auto flex max-w-2xl flex-1 flex-col gap-16 py-16 leading-[1.6] sm:py-32">
          <HomeHero />

          <Section className="flex flex-row gap-2">
            <ListItem href="https://x.com/brian_lovin" className="group -ml-1 p-2">
              <XIcon size={28} className="text-quaternary group-hover:text-primary select-none" />
            </ListItem>
            <ListItem href="https://www.youtube.com/@brian_lovin" className="group p-2">
              <YouTubeIcon
                size={32}
                className="text-quaternary select-none group-hover:text-[#FF0302]"
                playIconClassName="fill-[var(--background-color-main)] sm:fill-[var(--background-color-elevated)]  group-hover:fill-white"
              />
            </ListItem>
            <ListItem href="https://github.com/brianlovin" className="group p-2">
              <GitHubIcon
                size={28}
                className="text-quaternary group-hover:text-primary select-none"
              />
            </ListItem>
          </Section>

          <Section>
            <Link href="/writing" className="group flex items-center">
              <SectionHeading className="group-hover:text-primary transition-colors">
                Writing
              </SectionHeading>
              <ChevronRight
                size={32}
                className="text-quaternary group-hover:text-primary transition-all duration-150 group-hover:translate-x-0.5"
              />
            </Link>
            <RecentWriting />
          </Section>

          <Section>
            <SectionHeading>Projects</SectionHeading>
            <ProjectsList />
          </Section>
        </div>
      </div>
    </div>
  );
}

async function RecentWriting() {
  "use cache";
  cacheLife("days");
  cacheTag("notion:writing");
  const allPosts = isPlaceholderNotionBuild() ? [] : await getAllWritingPosts();

  return (
    <List>
      {recentWritingLinks(allPosts).map((post) => (
        <ListItem key={post.id} href={post.href}>
          <ListItemLabel className="line-clamp-none">{post.title}</ListItemLabel>
        </ListItem>
      ))}
    </List>
  );
}
