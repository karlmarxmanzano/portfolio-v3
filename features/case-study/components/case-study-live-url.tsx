import ArrowLink from "@/components/ui/arrow-link";

interface Props {
  url?: string
  label: string
}

const CaseStudyLiveUrl = ({ url, label }: Props) => {
  return (
    <div className="mt-[30px]">
      <h2 className="mb-2.5 text-[13px] font-medium text-muted-foreground">Live site</h2>
      <p className="m-0 text-[15px]">
        {url ? (
          <ArrowLink href={url} kind="external">
            {label}
          </ArrowLink>
        ) : (
          label
        )}
      </p>
    </div>
  )
}

export default CaseStudyLiveUrl
