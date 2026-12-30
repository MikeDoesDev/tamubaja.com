import Image from "next/image";
import Link from "next/link";
import { PersonPlaceholder } from "./PersonPlaceholder";
import { directoryHref } from "@/lib/directory";
import type { Member } from "@/lib/schemas";

const details = (member: Member) => [member.major, member.classYear && `Class of ${member.classYear}`].filter(Boolean).join(" · ");

const FACE_ZOOM = 1.35;

/** Zooms a 4:5 headshot so the face fills its round frame. faceY is the middle of the face, in percent from the top. */
function FacePhoto({ src, faceY = 40 }: { src: string; faceY?: number }) {
  return (
    <span
      className="absolute aspect-[4/5]"
      style={{
        width: `${FACE_ZOOM * 100}%`,
        left: `${50 - FACE_ZOOM * 50}%`,
        // Never slide past the top edge of the photo.
        top: `${Math.min(0, 50 - FACE_ZOOM * 1.25 * faceY)}%`,
      }}
    >
      <Image src={src} alt="" fill sizes="96px" className="object-cover" />
    </span>
  );
}

/** A subteam lead: photo, name, role, major and year. Opens their card in the student directory. */
export function LeadCard({ member, subteam }: { member: Member; subteam: string }) {
  return (
    <li>
      <Link
        href={directoryHref({ subteam, person: member.name })}
        className="group flex items-center gap-4 rounded-2xl border border-accent/60 bg-panel p-4 transition-colors hover:border-accent hover:bg-panel-2"
      >
        <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-[#101214]">
          {member.photo ? <FacePhoto src={member.photo} faceY={member.faceY} /> : <PersonPlaceholder />}
        </span>
        <span className="min-w-0 flex-1">
          {member.role && <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{member.role}</span>}
          <span className="block font-display text-2xl font-extrabold uppercase leading-tight">{member.name}</span>
          {details(member) && <span className="block text-sm text-muted">{details(member)}</span>}
        </span>
        <span aria-hidden="true" className="text-xl text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent">
          →
        </span>
      </Link>
    </li>
  );
}

/** A subteam member as a compact row that opens their card in the student directory. */
export function MemberRow({ member, subteam }: { member: Member; subteam: string }) {
  return (
    <li>
      <Link
        href={directoryHref({ subteam, person: member.name })}
        className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-panel-2"
      >
        <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#101214]">
          {member.photo ? <Image src={member.photo} alt="" fill sizes="36px" className="object-cover" /> : <PersonPlaceholder />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-lg font-bold uppercase leading-tight">{member.name}</span>
          {member.role && <span className="block truncate text-xs font-semibold text-accent">{member.role}</span>}
          {details(member) && <span className="block truncate text-xs text-muted">{details(member)}</span>}
        </span>
        <span aria-hidden="true" className="text-muted opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-accent">
          →
        </span>
      </Link>
    </li>
  );
}
