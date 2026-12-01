import { cn } from "@/lib/utils";
import DemoFrame, { DemoArrow, DemoInput } from "./demo-frame";

const listings = [
  { name: "Saturday Night Market", km: "1.2 km", tag: "Food", match: true },
  { name: "Riverside Food Fair", km: "3.4 km", tag: "Food", match: true },
  { name: "Makers Pop-up", km: "0.8 km", tag: "Crafts", match: false },
  { name: "Vintage Weekend", km: "2.1 km", tag: "Fashion", match: false },
];

const ListingsDemo = () => {
  return (
    <DemoFrame>
      <DemoInput className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-foreground">
        <span className="font-semibold text-muted-foreground">User</span>
        <span>Food vendor, within 5 km</span>
      </DemoInput>
      <DemoArrow />
      <ol className="m-0 grid list-none gap-1.5 p-0">
        {listings.map((l) => (
          <li
            key={l.name}
            className={cn(
              "grid grid-cols-[1fr_auto_auto] items-center gap-2.5 rounded-lg border px-3 py-2",
              l.match ? "border-accent font-semibold text-foreground" : "border-border text-muted-foreground"
            )}
          >
            <span>{l.name}</span>
            <span className="text-[13px] font-normal text-muted-foreground">{l.km}</span>
            <span className={cn("text-[12.5px] font-semibold", l.match && "text-highlight")}>{l.tag}</span>
          </li>
        ))}
      </ol>
    </DemoFrame>
  );
}

export default ListingsDemo
