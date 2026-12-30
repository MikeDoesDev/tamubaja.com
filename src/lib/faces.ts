/**
 * Where the face is in each 4:5 headshot, in percent of the photo:
 * [middle of the face from the left, eye line from the top, face size (about the distance from the eyes to the chin)].
 * Measured with a face-landmark detector. FacePhoto uses this to put everyone's eyes on the same line at the same size.
 * A photo that isn't listed uses DEFAULT_FACE, which suits a normal head-and-shoulders portrait.
 */
export type Face = readonly [centerX: number, eyeY: number, size: number];

export const DEFAULT_FACE: Face = [50, 42, 25];

export const FACES: Readonly<Record<string, Face>> = {
  "/images/team/aaron-lerner.jpg": [48.5, 44.3, 26.2],
  "/images/team/adam-rahrich.jpg": [53.9, 44.8, 22.2],
  "/images/team/aibel-jomon.jpg": [50.7, 44.6, 25.4],
  "/images/team/alex-lugo-2.jpg": [48.8, 47, 24.5],
  "/images/team/angelo-reyes.jpg": [52, 40.6, 22.4],
  "/images/team/ashish-malhotra.jpg": [50.4, 39.6, 27],
  "/images/team/braden-meuth.jpg": [49.8, 37.7, 18.5],
  "/images/team/cole-swank.jpg": [49.8, 29.4, 23.7],
  "/images/team/davi-araujo.jpg": [50.4, 42.5, 26.5],
  "/images/team/evan-kobes.jpg": [52.5, 44.8, 24.5],
  "/images/team/fabrizio-compean.jpg": [52.9, 35.3, 20.2],
  "/images/team/fernando-rodriguez.jpg": [49.2, 42.1, 24.5],
  "/images/team/garrett-sugg.jpg": [50.7, 45.1, 23.2],
  "/images/team/gavin-ordway.jpg": [51, 58.5, 29.2],
  "/images/team/grant-smith.jpg": [50.9, 29.2, 27.1],
  "/images/team/hayden-kaiser.jpg": [49.5, 25.2, 16.9],
  "/images/team/ivanna-rueda.jpg": [49.8, 33.8, 21],
  "/images/team/joseph-harb.jpg": [51.1, 45.3, 25.9],
  "/images/team/josh-emmet.jpg": [49.9, 44.2, 25.9],
  "/images/team/kevin-chen.jpg": [49.8, 38.9, 21.8],
  "/images/team/madeline-holmes.jpg": [52.1, 42.5, 21.2],
  "/images/team/michael-coggins.jpg": [50.8, 43, 26.9],
  "/images/team/oswaldo-alvarado.jpg": [50.2, 37.8, 23.7],
  "/images/team/owen-smith.jpg": [49.7, 49.9, 22.6],
  "/images/team/prat-prakash.jpg": [48.1, 43.3, 28.4],
  "/images/team/shiv-nair.jpg": [47.4, 45, 25.6],
  "/images/team/shriyans-muthyala.jpg": [50.3, 33.2, 24.5],
  "/images/team/vann-murray.jpg": [51.4, 39.7, 19.1],
};
