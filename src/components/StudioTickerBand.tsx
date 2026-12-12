import { Check, Sparkles } from "lucide-react";

const tickerItems = [
  { label: "BUILT AROUND YOUR BUSINESS", accent: true },
  { label: "Thoughtful design" },
  { label: "Practical development" },
  { label: "Custom CRM & automation" },
  { label: "Room to grow" },
  { label: "UDYAM / MSME Certified" },
  { label: "Responsive web & mobile craft" },
];

export function StudioTickerBand() {
  return (
    <div className="studio-band studio-ticker-band" aria-label="Studio principles">
      <div className="studio-ticker-viewport">
        <div className="studio-ticker-track">
          {[0, 1].map((groupIndex) => (
            <div className="studio-ticker-group" key={groupIndex} aria-hidden={groupIndex === 1}>
              {tickerItems.map((item) => (
                <span
                  key={`${groupIndex}-${item.label}`}
                  className={item.accent ? "studio-ticker-item is-lead" : "studio-ticker-item"}
                >
                  {item.accent ? (
                    <Sparkles className="studio-ticker-icon" aria-hidden="true" />
                  ) : (
                    <Check className="studio-ticker-icon" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                  <span className="studio-ticker-slash" aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
