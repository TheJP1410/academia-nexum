import { Link } from 'react-router';
import { Card } from '../../components/ui/Card';
import { Icon } from '../../components/ui/Icon';
import { cursos } from '../../content/cursos';
import { textosIntranet } from '../../content/intranet';
import { Pagina } from '../../intranet/comunes';

const t = textosIntranet.cursos;

export default function CursosPage() {
  return (
    <Pagina titulo={t.titulo} intro={t.intro}>
      <ul className="grid gap-gutter-md sm:grid-cols-2">
        {cursos.map((c) => (
          <li key={c.slug}>
            <Link
              to={c.slug}
              className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Card interactiva className="flex items-center gap-gutter-md">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-emerald-deep text-gold">
                  <Icon nombre={c.icono} className="text-[30px]" />
                </span>
                <span className="flex-1">
                  <span className="block font-title text-title-lg">{c.nombre}</span>
                  <span className="text-body-sm text-muted-light">
                    {t.clases} · {t.material}
                  </span>
                </span>
                <Icon nombre="chevron_right" className="text-[28px] text-primary" />
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </Pagina>
  );
}
