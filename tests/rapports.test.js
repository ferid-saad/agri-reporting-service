const request = require('supertest');
const app = require('../src/app');
const { agregerParMois } = require('../src/rapports');

describe('GET /rapports/consommation', () => {
  it('refuse une requête sans jeton', async () => {
    const res = await request(app).get('/rapports/consommation');
    expect(res.statusCode).toBe(401);
  });
});

describe('agregerParMois', () => {
  it('regroupe par parcelle et par mois et calcule l\'écart', () => {
    const arrosages = [
      { parcelle_id: 1, parcelle_nom: 'Nord', date_arrosage: '2026-10-27', volume_l: '600.00', volume_reel_l: '580.00' },
      { parcelle_id: 1, parcelle_nom: 'Nord', date_arrosage: '2026-10-30', volume_l: '1000.00', volume_reel_l: '990.00' },
      { parcelle_id: 1, parcelle_nom: 'Nord', date_arrosage: '2026-11-02', volume_l: '500.00', volume_reel_l: null },
    ];
    const rapport = agregerParMois(arrosages);

    expect(rapport).toHaveLength(2);
    expect(rapport[0].mois).toBe('2026-11');
    expect(rapport[0].reel_l).toBeNull();
    expect(rapport[0].ecart_l).toBeNull();
    expect(rapport[1].mois).toBe('2026-10');
    expect(rapport[1].prevu_l).toBe(1600);
    expect(rapport[1].reel_l).toBe(1570);
    expect(rapport[1].ecart_l).toBe(-30);
  });

  it('retourne un tableau vide sans arrosage', () => {
    expect(agregerParMois([])).toEqual([]);
  });
});