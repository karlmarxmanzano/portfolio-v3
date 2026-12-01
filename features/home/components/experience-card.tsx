import { homeExperience } from "@/constants/home";

export type HomeExperienceItem = (typeof homeExperience)[number];

interface Props {
  role: HomeExperienceItem
}

const ExperienceCard = ({ role }: Props) => {
  return (
    <li className="border-b border-border py-[22px] first:pt-0 last:border-b-0 last:pb-0">
      <h3 className="m-0 text-lg font-semibold">{role.title}</h3>
      <p className="mb-2.5 mt-1 font-mono text-[13px] text-muted-foreground">{role.meta}</p>
      <ul className="m-0 list-disc pl-5">
        {role.bullets.map((b) => <li key={b} className="mb-1.5 text-base">{b}</li>)}
      </ul>
    </li>
  )
}

export default ExperienceCard
