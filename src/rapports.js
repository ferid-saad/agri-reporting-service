const round2 = (n) => Math.round(n * 100) / 100;

function agregerParMois(arrosages) {
  const groupes = new Map();

  for (const a of arrosages) {
    const mois = a.date_arrosage.slice(0, 7);
    const cle = `${a.parcelle_id}|${mois}`;

    if (!groupes.has(cle)) {
      groupes.set(cle, {
        parcelle_id: a.parcelle_id,
        parcelle: a.parcelle_nom,
        mois,
        nb_arrosages: 0,
        nb_releves_reels: 0,
        prevu_l: 0,
        reel_l: 0,
      });
    }

    const g = groupes.get(cle);
    g.nb_arrosages += 1;
    g.prevu_l += Number(a.volume_l);
    if (a.volume_reel_l !== null && a.volume_reel_l !== undefined) {
      g.nb_releves_reels += 1;
      g.reel_l += Number(a.volume_reel_l);
    }
  }

  return [...groupes.values()]
    .map((g) => ({
      ...g,
      prevu_l: round2(g.prevu_l),
      reel_l: g.nb_releves_reels > 0 ? round2(g.reel_l) : null,
      ecart_l:
        g.nb_releves_reels === g.nb_arrosages ? round2(g.reel_l - g.prevu_l) : null,
    }))
    .sort((x, y) => y.mois.localeCompare(x.mois) || x.parcelle_id - y.parcelle_id);
}

module.exports = { agregerParMois };