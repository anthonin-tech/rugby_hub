import Image from "next/image";
import { logoImage } from "@/lib/club-logos";
import type { MatchTeam } from "@/lib/types";

// Logo d'équipe, ou pastille d'initiales si ESPN n'en fournit pas.
export default function TeamLogo({ team, className = "size-12" }: { team: Pick<MatchTeam, "name" | "logo">; className?: string }) {
  if (team.logo) {
    const { fit, ...image } = logoImage(team.logo, 96);
    return <Image {...image} alt="" className={`${className} shrink-0 ${fit}`} />;
  }
  return (
    <span aria-hidden="true"
      className={`${className} flex shrink-0 items-center justify-center rounded-full bg-navy/10 font-display text-sm font-bold text-navy/60`}>
      {team.name.slice(0, 3).toUpperCase()}
    </span>
  );
}
