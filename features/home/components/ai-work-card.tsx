import { Pills } from "@/components/ui/pill";
import { cn } from "@/lib/utils";
import { aiWork } from "@/constants/home";
import TicketDemo from "./demos/ticket-demo";
import SiteGenDemo from "./demos/site-gen-demo";
import ListingsDemo from "./demos/listings-demo";

export type AiWorkItem = (typeof aiWork.items)[number];

/** Optional demo per item, keyed by item id. Items without one render text only. */
const demos: Partial<Record<AiWorkItem["id"], React.ComponentType>> = {
  tickets: TicketDemo,
  sitegen: SiteGenDemo,
  listings: ListingsDemo,
};

interface Props {
  item: AiWorkItem
}

const AiWorkCard = ({ item }: Props) => {
  const Demo = demos[item.id];

  return (
    <li
      className={cn(
        "border-t border-border py-8 first:border-t-0 first:pt-1",
        Demo && "grid grid-cols-[5fr_6fr] items-start gap-8 max-[760px]:grid-cols-1 max-[760px]:gap-[18px] [&>*]:min-w-0"
      )}
    >
      <div>
        <h3 className="mb-2.5 text-[20px] font-bold tracking-[-0.01em]">{item.title}</h3>
        <p className="mb-0 text-base">{item.body}</p>
        <Pills items={item.tags} />
      </div>
      {Demo && <Demo />}
    </li>
  )
}

export default AiWorkCard
