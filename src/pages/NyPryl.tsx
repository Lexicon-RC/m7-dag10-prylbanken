import type { PrylFormular } from "../types.ts";
import NyPrylFormular from "../components/NyPrylFormular.tsx";
import Card from "../components/Card.tsx";

type NyPrylProps = {
  onSkapa: (formular: PrylFormular) => void;
};

export default function NyPryl({ onSkapa }: NyPrylProps) {
  return (
    <Card rubrik="Lägg ut en pryl">
      <p>Har du något som grannarna kan låna? Fyll i formuläret.</p>
      <NyPrylFormular onSkapa={onSkapa} />
    </Card>
  );
}
