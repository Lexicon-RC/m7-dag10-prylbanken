// Dag 8 · Detaljsida. :id i adressen hämtar vi med useParams. Det är alltid TEXT, så vi gör om det till tal.
import { Link, useParams } from "react-router";
import type { Pryl } from "../types.ts";
import { formatPris } from "../utils/format.ts";
import { useLan } from "../context/LanContext.tsx";
import Button from "../components/Button.tsx";
import StatusBadge from "../components/StatusBadge.tsx";
import Card from "../components/Card.tsx";

type PrylSidaProps = {
  prylar: Pryl[];
};

export default function PrylSida({ prylar }: PrylSidaProps) {
  const { id } = useParams<{ id: string }>();
  const { lan, dispatch } = useLan();
  const pryl = prylar.find((p) => p.id === Number(id));

  // Ett id som inte finns ger ett vänligt meddelande i stället för en tom sida.
  if (!pryl) {
    return (
      <Card rubrik="Prylen finns inte">
        <p>Vi hittade ingen pryl med id {id}.</p>
        <Link to="/">← Tillbaka till alla prylar</Link>
      </Card>
    );
  }

  const lanad = lan.some((l) => l.pryl.id === pryl.id);

  return (
    <article>
      <p>
        <Link to="/">← Tillbaka till alla prylar</Link>
      </p>
      <h2>{pryl.namn}</h2>
      <p aria-hidden="true" style={{ fontSize: "4rem", margin: 0 }}>
        {pryl.emoji}
      </p>
      <p>Kategori: {pryl.kategori}</p>
      <p>Ägare: {pryl.agare}</p>
      <p>{formatPris(pryl.prisPerDag)} per dag</p>
      <StatusBadge ledig={pryl.ledig} />
      <p>
        <Button disabled={!pryl.ledig || lanad} onClick={() => dispatch({ typ: "laggTill", pryl })}>
          {lanad ? "I din lista" : "Låna"}
        </Button>
      </p>
    </article>
  );
}
