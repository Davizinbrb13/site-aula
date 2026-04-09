"use client";

import React, { forwardRef, useEffect, useState } from "react";
import Link, { LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>, LinkProps {
  activeClassName?: string;
}

const SPY_SECTIONS = [
  { id: "secao-apresentacao-institucional", href: "/#secao-apresentacao-institucional" },
  { id: "secao-servicos-institucionais", href: "/#secao-servicos-institucionais" },
  { id: "secao-contato-institucional", href: "/#secao-contato-institucional" }
];

const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ href, children, className, activeClassName, ...props }, ref) => {
    const pathname = usePathname();
    const hrefString = typeof href === "string" ? href : href.pathname || "";
    
    const [activeHash, setActiveHash] = useState("/");

    useEffect(() => {
      // O ScrollSpy só deve funcionar quando o usuário está na home ("/")
      if (pathname !== "/") return;

      const handleScroll = () => {
        // Offset para acionar a troca de aba quando a seção atingir cerca do topo
        const scrollPosition = window.scrollY + Math.max(150, window.innerHeight / 3);
        let currentActive = "/";

        for (const secao of SPY_SECTIONS) {
          const element = document.getElementById(secao.id);
          if (element && scrollPosition >= element.offsetTop) {
            currentActive = secao.href;
          }
        }

        // Se o usuário rolou até o limite inferior da página garantimos que 'Contato' ficará ativo
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
           currentActive = "/#secao-contato-institucional";
        }

        setActiveHash(currentActive);
      };

      // Chama a checagem imediatamente no mount
      handleScroll();
      
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }, [pathname]);

    // O link é ativo se for o scrollSpy match (na home) ou match de url exata (para as outras páginas).
    let isActive = false;
    if (pathname === "/") {
      isActive = hrefString === activeHash;
    } else {
      isActive = pathname === hrefString;
    }

    return (
      <Link
        href={href}
        ref={ref}
        className={cn(className, isActive && activeClassName)}
        {...props}
      >
        {children}
      </Link>
    );
  }
);
NavLink.displayName = "NavLink";

export default NavLink;
