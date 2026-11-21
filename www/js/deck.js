// Rassemble les paquets de cartes. L'identifiant dérive de la question :
// corriger une réponse ou une explication ne fait donc pas perdre la progression.
import histoire from '../data/histoire.js';
import lettres from '../data/lettres.js';
import arts from '../data/arts.js';
import sciences from '../data/sciences.js';
import societe from '../data/societe.js';
import complements from '../data/complements.js';
import IMAGES from '../data/images.js';

function hash(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

const packs = [histoire, lettres, arts, sciences, societe, complements];

export const DECK = packs.flatMap((pack) =>
  Object.entries(pack).flatMap(([domain, rows]) =>
    rows.map(([q, a, wrong, x, topic]) => ({ id: `${domain}-${hash(q)}`, domain, q, a, wrong, x, topic, image: IMAGES[topic] ?? '' }))
  )
);
