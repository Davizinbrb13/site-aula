import Link from "next/link";
import { listarServicosInstitucionais } from "@/lib/servicos";

export default async function RodapeInstitucional() {
  const servicosInstitucionais = await listarServicosInstitucionais();

  return (
    <footer id="secao-contato-institucional" className="bg-primary text-primary-foreground">
      <div className="container mx-auto grid gap-10 px-4 py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] lg:px-6">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-meta-highlight">
            Meta Consultoria
          </p>
          <h2 className="mt-4 text-2xl tracking-tight md:text-3xl">
            Vamos estruturar o proximo passo do seu negocio.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-primary-foreground/80">
            Unimos visao estrategica, organizacao operacional e clareza financeira para apoiar
            empresas em ciclos de crescimento mais consistentes.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-meta-highlight">
            Servicos oferecidos
          </h3>
          <ul className="mt-4 space-y-3">
            {servicosInstitucionais.map((servicoInstitucional) => (
              <li key={servicoInstitucional.slug}>
                <Link
                  href={`/servicos/${servicoInstitucional.slug}`}
                  className="text-sm text-primary-foreground/80 transition-colors hover:text-meta-highlight"
                >
                  {servicoInstitucional.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-meta-highlight">
            Canais de contato
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
            <li>Niteroi, RJ</li>
            <li>
              <Link href="tel:+5521991227278" className="transition-colors hover:text-meta-highlight">
                +55 21 99122-7278
              </Link>
            </li>
            <li>
              <Link
                href="https://metaconsultoria.com.br"
                className="transition-colors hover:text-meta-highlight"
              >
                metaconsultoria.com.br
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-[10px] uppercase tracking-[0.3em] text-primary-foreground/65">
        Copyright 2026 Meta Consultoria
      </div>
    </footer>
  );
}
