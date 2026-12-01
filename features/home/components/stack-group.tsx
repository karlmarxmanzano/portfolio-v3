import { Pills } from "@/components/ui/pill";
import { stack } from "@/constants/home";

export type StackGroupItem = (typeof stack.groups)[number];

interface Props {
  group: StackGroupItem
}

const StackGroup = ({ group }: Props) => {
  return (
    <div className="grid grid-cols-[170px_1fr] items-start gap-4 border-b border-border py-3.5 last:border-b-0 max-[680px]:grid-cols-1 max-[680px]:gap-1">
      <dt className="pt-1 font-mono text-[13px] text-muted-foreground">{group.name}</dt>
      <dd className="m-0">
        <Pills items={group.items} label={group.name} className="m-0" />
      </dd>
    </div>
  )
}

export default StackGroup
