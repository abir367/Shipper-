import Fuse from 'fuse.js';

const tousLesElements = [
  { label: 'FastFood', route: 'Resto', type: 'service' },
  { label: 'Magasin', route: 'Shop', type: 'service' },
  { label: 'Paiement factures', route: 'Paiement', type: 'service' },
  { label: 'Collecte du paquet', route: 'NouvelleDemande', type: 'service' },
  { label: 'Mechmecha', route: 'Resto', type: 'resto' },
  { label: 'L’Agora', route: 'Resto', type: 'resto' },
  { label: 'Plan B', route: 'Resto', type: 'resto' },
  { label: 'Pringless', route: 'Resto', type: 'resto' },
  { label: 'Tonton', route: 'Resto', type: 'resto' },
  { label: 'Suivi demande', route: 'SuiviDemande', type: 'autre' },
  { label: 'Historique', route: 'Historique', type: 'autre' },
  { label: 'Message', route: 'Message', type: 'autre' },
  { label: 'Profil', route: 'Account', type: 'autre' },
];

const options = {
  keys: ['label'],
  threshold: 0.4, // 0 = très strict, 1 = très tolérant
};

const fuse = new Fuse(tousLesElements, options);

export default function Rechercher(query) {
  const resultats = fuse.search(query.trim());

  if (resultats.length > 0) {
    return resultats[0].item; // on retourne le premier match
  }

  return null; // aucun résultat
}
