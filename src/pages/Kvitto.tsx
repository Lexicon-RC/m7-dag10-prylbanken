// Dag 10 · Kvittosida: visar det som skickades. Utan kvitto (t.ex. direkt via adressen) visar vi ett vänligt besked.
// UPPGIFT:
//   const { kvitto } = useLan();
//   kvitto === null → <Card rubrik="Ingen förfrågan"><p>Du har ingen skickad förfrågan att visa.</p><Link to="/">Till startsidan</Link></Card>
//   annars <Card rubrik="Förfrågan skickad"> med:
//     <p role="status">Tack! Dina grannar får din förfrågan.</p>
//     en <ul> där varje rad är <li key={pryl.id}>{pryl.namn}: {dagar} dagar, {formatPris(pryl.prisPerDag * dagar)}</li>
//     <p><strong>Totalt: {formatPris(kvitto.summa)}</strong></p>
//     <Link to="/">Låna något mer</Link>
export default function Kvitto() {
  return <p>Kvitto kommer här</p>;
}
