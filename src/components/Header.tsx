import Image from "next/image";
import Link from "next/link";
import NavLink from "@/components/NavLink";
import MenuMobileInstitucional from "@/components/HeaderMenuMobile";

type LinkDeNavegacaoInstitucional = {
  rotuloDeNavegacao: string;
  ancoraDeDestino: string;
};

const linksPrincipaisDoSite: ReadonlyArray<LinkDeNavegacaoInstitucional> = [
  { rotuloDeNavegacao: "Sobre", ancoraDeDestino: "/#secao-apresentacao-institucional" },
  { rotuloDeNavegacao: "Servicos", ancoraDeDestino: "/#secao-servicos-institucionais" },
  { rotuloDeNavegacao: "Contato", ancoraDeDestino: "/#secao-contato-institucional" },
];

export default function CabecalhoInstitucional() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-primary/95 py-3 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-6">
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/Logo-Meta-Consultoria.png"
            alt="Logo da Meta Consultoria"
            width={140}
            height={35}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {linksPrincipaisDoSite.map((linkPrincipal) => (
            <NavLink
              key={linkPrincipal.ancoraDeDestino}
              href={linkPrincipal.ancoraDeDestino}
              className="rounded-md px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-white/10 hover:text-meta-highlight"
              activeClassName="bg-white/10 text-meta-highlight"
            >
              {linkPrincipal.rotuloDeNavegacao}
            </NavLink>
          ))}
        </nav>

        {/* Skill next-best-practices: mantemos a maior parte do Header como Server Component
            e isolamos a interatividade apenas no menu mobile. */}
        <MenuMobileInstitucional linksDeNavegacao={linksPrincipaisDoSite} />
      </div>
    </header>
  );
}
