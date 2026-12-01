import DemoFrame, { DemoArrow, DemoInput } from "./demo-frame";

const TicketDemo = () => {
  return (
    <DemoFrame>
      <DemoInput className="text-muted-foreground">
        <span className="font-semibold">Sentry</span>
        <code className="mt-1 block break-words font-mono text-[12.5px] text-foreground">
          Attempt to read property &quot;total&quot; on null
          <br />
          app/Services/InvoiceService.php:142
        </code>
      </DemoInput>
      <DemoArrow />
      <div className="rounded-lg border border-accent px-3.5 py-3">
        <p className="m-0 font-semibold text-foreground">Invoice total fails when an order has no line items</p>
        <p className="m-0 mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-muted-foreground">
          <span className="font-semibold text-danger">Bug</span>
          <span>Priority: High</span>
          <span>Estimate: 2 pts</span>
        </p>
        <p className="m-0 mt-2.5 text-[13px] text-muted-foreground">Suggested fix</p>
        <pre className="m-0 mt-1 whitespace-pre-wrap rounded-md bg-background px-2.5 py-2 font-mono text-[12.5px] leading-[1.6] [overflow-wrap:anywhere]">
          <span className="text-muted-foreground line-through">- $total = $order-&gt;items-&gt;total;</span>
          {"\n"}
          <span className="font-semibold text-accent">+ $total = $order-&gt;items?-&gt;total ?? 0;</span>
        </pre>
      </div>
    </DemoFrame>
  );
}

export default TicketDemo
