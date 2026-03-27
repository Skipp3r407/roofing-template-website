import { COMPANY } from "@/lib/constants";

const items = [
  { label: "Licensed & insured", sub: `License #${COMPANY.license}` },
  { label: "BBB Accredited", sub: "Trusted contractor" },
  { label: "Google Guaranteed", sub: "Verified service" },
  { label: "Storm response", sub: "Emergency & tarping" },
];

export function TrustBar() {
  return (
    <div className="border-y border-brand-steel/15 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-4 py-4 sm:gap-10 lg:px-8">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 text-brand-navy"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gold/15 text-brand-gold">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <div>
              <p className="text-sm font-bold leading-tight">{item.label}</p>
              <p className="text-xs text-brand-steel">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
