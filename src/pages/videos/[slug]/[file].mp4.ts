// Video dei progetti: i file .mp4 nella cartella videos/ del progetto
// vengono pubblicati su /videos/<slug>/<file>.mp4.
// Le bozze sono escluse dalla build come le loro schede (getProjects le filtra).
import type { APIRoute, GetStaticPaths } from 'astro';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { getProjects } from '../../../lib/projects';

const projectsDir = path.join(process.cwd(), 'src/content/projects');

export const getStaticPaths = (async () => {
  const paths = [];
  for (const p of await getProjects()) {
    const files = await readdir(path.join(projectsDir, p.id, 'videos')).catch(() => [] as string[]);
    for (const file of files.filter((f) => f.endsWith('.mp4'))) {
      paths.push({ params: { slug: p.id, file: file.slice(0, -4) } });
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const data = await readFile(path.join(projectsDir, params.slug!, 'videos', `${params.file}.mp4`));
  return new Response(data, { headers: { 'Content-Type': 'video/mp4' } });
};
