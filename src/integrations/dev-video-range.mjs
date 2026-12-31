// Solo in anteprima (npm run dev): serve i video dei progetti rispondendo alle richieste "Range".
// Safari su iPhone e iPad chiede i video a pezzi e, senza risposta 206, non li fa partire.
// Online lo fa già GitHub Pages; nella build questa integrazione non fa niente.
import fs from 'node:fs';
import path from 'node:path';

export default function devVideoRange() {
  return {
    name: 'carpilab-dev-video-range',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const range = req.headers.range;
          const m = range && /\/videos\/([a-z0-9-]+)\/([A-Za-z0-9._-]+)\.mp4\/?(?:[?#].*)?$/.exec(req.url || '');
          if (!m) return next();
          const file = path.join(process.cwd(), 'src/content/projects', m[1], 'videos', `${m[2]}.mp4`);
          if (!fs.existsSync(file)) return next();
          const size = fs.statSync(file).size;
          const r = /^bytes=(\d*)-(\d*)$/.exec(String(range).trim());
          if (!r || (!r[1] && !r[2])) return next();
          const start = r[1] ? Number(r[1]) : Math.max(0, size - Number(r[2]));
          const end = r[1] && r[2] ? Math.min(Number(r[2]), size - 1) : size - 1;
          if (start >= size || start > end) {
            res.writeHead(416, { 'Content-Range': `bytes */${size}` });
            return res.end();
          }
          res.writeHead(206, {
            'Content-Type': 'video/mp4',
            'Accept-Ranges': 'bytes',
            'Content-Range': `bytes ${start}-${end}/${size}`,
            'Content-Length': String(end - start + 1),
          });
          fs.createReadStream(file, { start, end }).pipe(res);
        });
      },
    },
  };
}
