import JsonLd from "@/components/JsonLd";
import { officeLd } from "@/lib/jsonld";
import { OFFICE_LOCATIONS } from "@/lib/ai-positioning";

// The contact page is a client component, so its structured data (P2.5: one
// ProfessionalService per office) is rendered here on the server.
export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={OFFICE_LOCATIONS.map(officeLd)} />
      {children}
    </>
  );
}
