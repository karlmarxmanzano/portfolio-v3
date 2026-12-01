import { site } from "@/constants/site";
import Avatar, { AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const initials = site.name
  .split(" ")
  .map((part) => part[0])
  .slice(0, 2)
  .join("");

const Portrait = () => {
  return (
    <Avatar className="size-20 border-2 border-accent bg-background p-[3px] after:hidden">
      <AvatarImage src={site.portrait} alt={`Portrait of ${site.name}`} width={80} height={80} />
      <AvatarFallback className="text-lg">{initials}</AvatarFallback>
    </Avatar>
  );
}

export default Portrait
