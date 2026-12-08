// Dag 8 · NavLink är en länk som byter sida UTAN att ladda om hela sidan. Den vet också om den är aktiv.
import { NavLink } from "react-router";

type HeaderProps = {
  antalFavoriter: number;
};

export default function Header({ antalFavoriter }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <h1>Prylbanken</h1>
        <p className="header__slogan">Låna prylar av dina grannar</p>
      </div>
      <nav aria-label="Huvudmeny">
        {/* end: Start är bara aktiv på exakt "/", annars skulle den vara aktiv på alla sidor */}
        <NavLink to="/" end>
          Start
        </NavLink>
        <NavLink to="/ny">Lägg ut</NavLink>
        <NavLink to="/om-oss">Om oss</NavLink>
      </nav>
      {/* aria-live="polite": skärmläsare läser upp nya värdet när siffran ändras */}
      <p className="header__favoriter" aria-live="polite">
        Favoriter: {antalFavoriter}
      </p>
    </header>
  );
}
