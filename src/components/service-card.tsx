import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type PropriedadesCartaoResumoServico = {
  tituloDoServico: string;
  resumoDoServico: string;
  rotaDeDetalhes: string;
};

export default function CartaoResumoServico({
  tituloDoServico,
  resumoDoServico,
  rotaDeDetalhes,
}: PropriedadesCartaoResumoServico) {
  return (
    <Card className="flex h-full flex-col shadow-sm transition-shadow hover:shadow-md">
      <CardHeader>
        <CardTitle>
          {/* O titulo do card usa `h3` para reforcar a hierarquia semantica da secao. */}
          <h3 className="text-base leading-tight text-primary">{tituloDoServico}</h3>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm leading-relaxed text-muted-foreground">{resumoDoServico}</p>
      </CardContent>
      <CardFooter>
        <Button
          asChild
          variant="outline"
          className="w-full border-meta-highlight text-primary hover:bg-meta-highlight/10"
        >
          <Link href={rotaDeDetalhes}>Saiba mais</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
