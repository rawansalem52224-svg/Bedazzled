import { siteContent } from "@/lib/content";

export function Ticker() {
  const messages = siteContent.tickerMessages;

  return (
    <div
      className="overflow-hidden bg-berry-600 py-2 text-ivory"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee gap-12">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-12">
            {messages.map((msg, i) => (
              <span key={`${copy}-${i}`} className="text-xs font-bold uppercase tracking-widest whitespace-nowrap">
                {msg}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
