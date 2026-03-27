import type { ServiceCardIcon } from "@/lib/county-pages";

const stroke = "stroke-current";

export function CountyServiceIcon({ name }: { name: ServiceCardIcon }) {
  switch (name) {
    case "install":
      return (
        <svg className={`h-8 w-8 ${stroke}`} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      );
    case "repair":
      return (
        <svg className={`h-8 w-8 ${stroke}`} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655-5.653a2.548 2.548 0 010-3.586A2.548 2.548 0 016.5 4.5c.256 0 .512.039.755.115l4.21 1.605a4 4 0 013.498 3.498l1.605 4.21c.076.243.115.499.115.755 0 .92-.368 1.792-1.023 2.438l-3.03 2.496z" />
        </svg>
      );
    case "maintenance":
      return (
        <svg className={`h-8 w-8 ${stroke}`} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.09.543-.36 1.064-.918 1.14a48.11 48.11 0 01-3.478.397m0 0c-.45 1.043-.99 2.025-1.593 2.925m1.593-2.925c.45-1.043.99-2.025 1.593-2.925M9 12a3 3 0 11-6 0 3 3 0 016 0zm12 0a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case "storm":
      return (
        <svg className={`h-8 w-8 ${stroke}`} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      );
    case "emergency":
      return (
        <svg className={`h-8 w-8 ${stroke}`} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
      );
    case "inspection":
      return (
        <svg className={`h-8 w-8 ${stroke}`} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    default:
      return null;
  }
}
