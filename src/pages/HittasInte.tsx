import { Link } from "react-router";
import Card from "../components/Card.tsx";

export default function HittasInte() {
  return (
    <Card rubrik="Sidan finns inte">
      <p>Den här adressen leder ingenstans.</p>
      <Link to="/">Gå till startsidan</Link>
    </Card>
  );
}
