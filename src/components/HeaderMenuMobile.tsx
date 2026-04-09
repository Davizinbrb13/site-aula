"use client";

import Link from "next/link";
import NavLink from "@/components/NavLink";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type LinkDeNavegacaoInstitucional = {
  rotuloDeNavegacao: string;
  ancoraDeDestino: string;
};

type PropriedadesMenuMobileInstitucional = {
  linksDeNavegacao: ReadonlyArray<LinkDeNavegacaoInstitucional>;
};

export default function MenuMobileInstitucional({
  linksDeNavegacao,
}: PropriedadesMenuMobileInstitucional) {
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Abrir menu institucional</span>
          </Button>
        </SheetTrigger>

        <SheetContent side="right" className="border-white/10 bg-primary text-primary-foreground">
          <SheetHeader className="mb-8 border-b border-white/10 pb-4">
            <SheetTitle className="text-left text-sm font-bold uppercase tracking-[0.2em]">
              Navegacao principal
            </SheetTitle>
          </SheetHeader>

          <nav className="flex flex-col gap-4 px-4">
            {linksDeNavegacao.map((linkDeNavegacao) => (
              <SheetClose asChild key={linkDeNavegacao.ancoraDeDestino}>
                <NavLink
                  href={linkDeNavegacao.ancoraDeDestino}
                  className="rounded-md px-3 py-2 text-base font-bold uppercase tracking-[0.15em] transition-colors hover:bg-white/10 hover:text-meta-highlight"
                  activeClassName="bg-white/10 text-meta-highlight"
                >
                  {linkDeNavegacao.rotuloDeNavegacao}
                </NavLink>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
