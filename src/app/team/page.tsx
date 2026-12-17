import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import { Eyebrow, Section, SectionHeading } from "@/components/Section";
import { SubteamExplorer } from "@/components/SubteamExplorer";
import { getSite, getTeam } from "@/lib/content";
import { directoryHref } from "@/lib/directory";
import type { Lead } from "@/lib/schemas";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Meet the team",
  description:
    "Meet the Aggie engineers and business students who design, build, test, and fund Texas A&M Baja SAE's car every year.",
  path: "/team",
});

function LeadList({ title, leads }: { title: string; leads: Lead[] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{title}</h3>
      <ul className="mt-2 divide-y divide-line">
        {leads.map((lead) => (
          <li key={lead.name}>
            <Link href={directoryHref({ person: lead.name })} className="group flex flex-wrap items-baseline justify-between gap-x-4 py-2.5">
              <span className="font-display text-2xl font-extrabold uppercase leading-tight transition-colors group-hover:text-accent">{lead.name}</span>
              <span className="text-sm text-accent">{lead.role}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TeamPage() {
  const team = getTeam();
  const site = getSite();
  const pictured = (team.leadsPhoto?.leftToRight ?? []).flatMap((name) => team.leads.filter((lead) => lead.name === name));
  const notPictured = team.leads.filter((lead) => !pictured.includes(lead));

  return (
    <>
      <PageHero
        eyebrow="The team"
        title="The team behind car #51"
        intro="Aggie engineers and business students who design, build, test, and fund a new off-road car every year."
        image={site.teamPhoto}
        imageAlt="Texas A&M Baja SAE team with the car"
        actions={
          <ButtonLink href="/team/directory">Browse the student directory</ButtonLink>
        }
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading>Our story</SectionHeading>
            <div className="mt-6 space-y-4 text-lg text-muted">
              {team.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src={site.teamPhoto} alt="Texas A&M Baja SAE team group photo" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </Section>

      {team.leads.length > 0 && (
        <Section id="leadership" className="bg-panel/40">
          <Eyebrow>Leadership</Eyebrow>
          <SectionHeading>Who runs the program</SectionHeading>
          <div className={`mt-10 grid items-center gap-8 ${team.leadsPhoto ? "lg:grid-cols-[1.35fr_1fr] lg:gap-12" : ""}`}>
            {team.leadsPhoto && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                <Image
                  src={team.leadsPhoto.photo}
                  alt={`From left to right: ${pictured.map((lead) => lead.name).join(", ")}`}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="space-y-8">
              {pictured.length > 0 && <LeadList title="From left to right" leads={pictured} />}
              {notPictured.length > 0 && <LeadList title={pictured.length ? "Not pictured" : "Team leads"} leads={notPictured} />}
            </div>
          </div>
        </Section>
      )}

      <Section id="subteams" className="topo-bg">
        <Eyebrow>Six subteams, one car</Eyebrow>
        <SectionHeading>Meet the subteams</SectionHeading>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Each subteam owns a part of the car. Pick one to meet its people, or{" "}
          <Link href="/team/directory" className="font-semibold text-accent underline underline-offset-4 hover:text-ink">
            browse the full student directory
          </Link>
          .
        </p>
        <div className="mt-8">
          <SubteamExplorer subteams={team.subteams} />
        </div>
      </Section>

      <section className="slash-y bg-maroon px-4 pb-28 pt-28 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-extrabold uppercase leading-none">Hiring engineers?</h2>
            <p className="mt-3 text-white/85">Sponsors get our resume book and can recruit at team meetings.</p>
            <div className="mt-6">
              <ButtonLink href="/sponsors?interest=recruiting#inquire">Request our resume book</ButtonLink>
            </div>
          </div>
          <div>
            <h2 className="font-display text-4xl font-extrabold uppercase leading-none">Want to join?</h2>
            <p className="mt-3 text-white/85">Open to every major and class year. See how new members get started.</p>
            <div className="mt-6">
              <ButtonLink href="/development" variant="secondary">
                How to join
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
