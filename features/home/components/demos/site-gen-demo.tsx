import { aiWorkDemos } from "@/constants/home";
import DemoFrame, { DemoArrow, DemoInput } from "./demo-frame";

const SiteGenDemo = () => {
  return (
    <DemoFrame>
      <DemoInput className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-foreground">
        <span role="img" aria-label="Color palette" className="inline-flex gap-1">
          {aiWorkDemos.siteGenPalette.map((c) => (
            <i key={c} className="inline-block size-4 rounded-full border border-border" style={{ background: c }} />
          ))}
        </span>
        <span>Mia&apos;s Bakery, open 7am to 3pm</span>
        <span className="text-muted-foreground">Style: warm, minimal</span>
      </DemoInput>
      <DemoArrow />
      {/* The miniature site keeps its own fixed colors in both themes */}
      <div role="img" aria-label="Miniature of a generated one-page bakery website" className="overflow-hidden rounded-lg border border-border bg-white text-[#264653]">
        <div className="flex gap-[5px] bg-[#EEF0F2] px-[9px] py-[7px]">
          {[0, 1, 2].map((i) => <i key={i} className="size-2 rounded-full bg-[#C9CED3]" />)}
        </div>
        <div className="flex items-center gap-2 px-3 py-2 text-[12.5px]">
          <b className="mr-auto">Mia&apos;s Bakery</b>
          {[0, 1, 2].map((i) => <span key={i} className="h-[5px] w-[26px] rounded-[3px] bg-[#C9D6D3]" />)}
        </div>
        <div className="mx-3 rounded-md bg-[#264653] px-3.5 py-[18px] text-white">
          <b className="block text-[15px]">Fresh bread, every morning</b>
          <span className="text-[12.5px] text-[#E9C46A]">Open 7am to 3pm</span>
        </div>
        <div className="grid grid-cols-3 gap-2 px-3 pb-3 pt-2.5">
          <span className="h-[34px] rounded-[5px] bg-[#F4E8C1]" />
          <span className="h-[34px] rounded-[5px] bg-[#CFE7E4]" />
          <span className="h-[34px] rounded-[5px] bg-[#F4E8C1]" />
        </div>
      </div>
    </DemoFrame>
  );
}

export default SiteGenDemo
