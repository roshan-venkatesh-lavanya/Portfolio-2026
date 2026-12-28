/**
 * Approved textile captions, verbatim from the requirements document.
 * Each caption is NAME · region · technique; scene 2 carries two textiles.
 * `lang` marks words from Indian languages so screen readers can switch voice.
 */
export interface CaptionPart {
  name: string;
  region: string;
  technique: string;
}

export const captions: Record<string, CaptionPart[]> = {
  loom: [
    {
      name: 'JACQUARD LOOM',
      region: 'Lyon, 1804',
      technique:
        'punch cards controlled the pattern; Babbage borrowed the idea for his Analytical Engine',
    },
  ],
  hero: [
    {
      name: 'KANCHIPURAM SILK',
      region: 'Tamil Nadu',
      technique:
        'mulberry silk and zari; body and border woven separately and interlocked (korvai)',
    },
  ],
  about: [
    {
      name: 'KALAMKARI',
      region: 'Srikalahasti and Machilipatnam, Andhra Pradesh',
      technique: 'drawn with a pen (kalam) or block-printed with natural dyes',
    },
    {
      name: 'PASHMINA',
      region: 'Kashmir',
      technique: 'hand-spun from the fine undercoat of Changthangi goats',
    },
  ],
  skills: [
    {
      name: 'MADRAS CHECKS',
      region: 'Tamil Nadu',
      technique: 'yarn-dyed cotton; checks form where coloured stripes cross',
    },
  ],
  flagship: [
    {
      name: 'PATAN PATOLA',
      region: 'Gujarat',
      technique: 'double ikat: both warp and weft are tie-dyed before weaving',
    },
  ],
  work: [
    {
      name: 'IKAT',
      region: 'Pochampally, Telangana and Odisha',
      technique: 'threads resist-dyed before weaving, so the pattern forms on the loom',
    },
  ],
  experience: [
    {
      name: 'LEHERIYA',
      region: 'Rajasthan',
      technique: 'resist-dyed in diagonal waves; from lehar, wave',
    },
  ],
  achievements: [
    {
      name: 'BANDHANI',
      region: 'Gujarat and Rajasthan',
      technique:
        'tiny knots tied before dyeing; each untied knot leaves a dot; from bandhan, to tie',
    },
  ],
  education: [
    {
      name: 'JAMDANI',
      region: 'Bengal',
      technique: 'fine muslin with motifs inlaid by hand as the cloth is woven',
    },
  ],
  lab: [
    {
      name: 'JUTE',
      region: 'Bengal',
      technique: 'the golden fibre: coarse, strong, honest',
    },
  ],
  contact: [
    {
      name: 'PAITHANI',
      region: 'Paithan, Maharashtra',
      technique: 'silk and zari, famed for peacocks and lotuses on the pallu',
    },
  ],
};

/** Words in captions that come from Indian languages, with their BCP 47 tags. */
export const captionLang: Record<string, string> = {
  kalam: 'hi',
  korvai: 'ta',
  lehar: 'hi',
  bandhan: 'hi',
};

export function captionText(parts: CaptionPart[]): string {
  return parts.map((p) => `${p.name} · ${p.region} · ${p.technique}`).join('; ');
}
