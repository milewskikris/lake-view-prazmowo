/** Zestawienie powierzchni użytkowej domu typu 1a – projekt budowlany, wariant 4, rys. A-03 i A-04 (11.2026). */
export interface Room {
  no: string;
  name: string;
  area: number;
}

export const groundFloor: Room[] = [
  { no: "1.1", name: "Salon", area: 28.74 },
  { no: "1.2", name: "Kuchnia", area: 13.0 },
  { no: "1.3", name: "Komunikacja", area: 8.0 },
  { no: "1.4", name: "Korytarz", area: 5.1 },
  { no: "1.6", name: "Pokój", area: 14.18 },
  { no: "1.7", name: "Łazienka", area: 6.36 },
  { no: "1.8", name: "Wiatrołap", area: 14.17 },
  { no: "1.9", name: "Garaż", area: 23.91 },
  { no: "1.10", name: "Komunikacja", area: 3.76 },
  { no: "1.11", name: "Zaplecze higieniczno-sanitarne", area: 3.4 },
  { no: "1.12", name: "Sauna", area: 3.69 },
];

export const attic: Room[] = [
  { no: "2.1", name: "Sypialnia", area: 20.24 },
  { no: "2.2", name: "Garderoba", area: 6.16 },
  { no: "2.3", name: "Łazienka", area: 4.85 },
  { no: "2.4", name: "Pokój", area: 15.57 },
  { no: "2.6", name: "Komunikacja", area: 9.72 },
  { no: "2.9", name: "Pokój", area: 11.19 },
  { no: "2.10", name: "Pomieszczenie techniczne", area: 3.21 },
  { no: "2.11", name: "Łazienka", area: 4.21 },
  { no: "2.13", name: "Komunikacja", area: 3.95 },
  { no: "2.14", name: "Komunikacja", area: 3.31 },
];

/** Sumy wg projektu (podawane w dokumentacji – nie przeliczamy, aby uniknąć różnic zaokrągleń). */
export const totals = { ground: 124.31, attic: 82.4, total: 206.71, garage: 23.91, terrace: 18.22 };

export const m2 = (v: number) =>
  `${v.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m²`;
