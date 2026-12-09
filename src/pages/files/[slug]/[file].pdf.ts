// Allegati dei progetti (es. guida PDF di montaggio): i file .pdf messi nella cartella
// del progetto vengono pubblicati su /files/<slug>/<file>.pdf.
// Le bozze sono escluse dalla build come le loro schede (getProjects le filtra).
import type { APIRoute, GetStaticPaths } from 'astro';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { getProjects } from '../../../lib/projects';

const projectsDir = path.join(process.cwd(), 'src/content/projects');

export const getStaticPaths = (async () => {
  const paths = [];
  for (const p of await getProjects()) {
    const files = await readdir(path.join(projectsDir, p.id)).catch(() => [] as string[]);
    for (const file of files.filter((f) => f.endsWith('.pdf'))) {
      paths.push({ params: { slug: p.id, file: file.slice(0, -4) } });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const data = await readFile(path.join(projectsDir, params.slug!, `${params.file}.pdf`));
  return new Response(data, { headers: { 'Content-Type': 'application/pdf' } });
};
