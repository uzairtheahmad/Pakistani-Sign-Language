import {
  FaEnvelope,
  FaGithub,
  FaGlobe,
  FaGraduationCap,
  FaLinkedin,
  FaUniversity,
} from "react-icons/fa";
import type { TeamLink, TeamMember } from "@/data/team";

const ICONS = {
  website: FaGlobe,
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
  faculty: FaUniversity,
  scholar: FaGraduationCap,
} satisfies Record<TeamLink["kind"], React.ComponentType<{ "aria-hidden"?: boolean }>>;

export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="card lift flex h-full flex-col items-center text-center">
      <img
        src={member.image}
        alt=""
        className="nudge h-24 w-24 rounded-full border-2 border-[var(--border)] object-cover"
      />

      <h3 className="mt-4 text-lg">{member.name}</h3>
      <p className="muted mt-1 text-sm">{member.role}</p>

      {/* mt-auto keeps the link row on the baseline so cards match height. */}
      <div className="mt-auto flex flex-wrap justify-center gap-2 pt-5">
        {member.links.map((link) => {
          const Icon = ICONS[link.kind];

          return (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on ${link.label}`}
              className="icon-link"
            >
              <Icon aria-hidden={true} />
              <span>{link.label}</span>
            </a>
          );
        })}
      </div>
    </article>
  );
}
