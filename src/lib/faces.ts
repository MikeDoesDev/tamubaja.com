/**
 * Where the head is in each 4:5 headshot, in percent of the photo: [center from the left, top of the hair, chin].
 * FacePhoto uses this to zoom every headshot to about the same face size.
 * A photo that isn't listed uses DEFAULT_FACE, which suits a normal head-and-shoulders portrait.
 */
export type Face = readonly [centerX: number, top: number, chin: number];

export const DEFAULT_FACE: Face = [50, 14, 66];

export const FACES: Readonly<Record<string, Face>> = {
  "/images/team/aaron-lerner.jpg": [48, 16, 69],
  "/images/team/adam-rahrich.jpg": [52, 14, 66],
  "/images/team/aibel-jomon.jpg": [50, 11, 70],
  "/images/team/alex-lugo-2.jpg": [50, 16, 68],
  "/images/team/angelo-reyes.jpg": [50, 12, 66],
  "/images/team/ashish-malhotra.jpg": [50, 15, 64],
  "/images/team/braden-meuth.jpg": [50, 14, 55],
  "/images/team/cole-swank.jpg": [49, 3, 54],
  "/images/team/davi-araujo.jpg": [50, 14, 69],
  "/images/team/evan-kobes.jpg": [53, 15, 70],
  "/images/team/fabrizio-compean.jpg": [52, 10, 55],
  "/images/team/fernando-rodriguez.jpg": [48, 15, 64],
  "/images/team/garrett-sugg.jpg": [51, 16, 68],
  "/images/team/gavin-ordway.jpg": [51, 23, 84],
  "/images/team/grant-smith.jpg": [51, 0, 55],
  "/images/team/hayden-kaiser.jpg": [50, 9, 45],
  "/images/team/ivanna-rueda.jpg": [49, 12, 54],
  "/images/team/joseph-harb.jpg": [51, 15, 70],
  "/images/team/josh-emmet.jpg": [50, 12, 66],
  "/images/team/kevin-chen.jpg": [50, 15, 59],
  "/images/team/madeline-holmes.jpg": [52, 16, 61],
  "/images/team/michael-coggins.jpg": [50, 16, 66],
  "/images/team/oswaldo-alvarado.jpg": [50, 15, 59],
  "/images/team/owen-smith.jpg": [50, 15, 70],
  "/images/team/prat-prakash.jpg": [49, 13, 68],
  "/images/team/shiv-nair.jpg": [48, 13, 68],
  "/images/team/shriyans-muthyala.jpg": [50, 4, 61],
  "/images/team/vann-murray.jpg": [51, 13, 60],
};
