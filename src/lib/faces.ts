/**
 * Where the face is in each 4:5 headshot, in percent of the photo:
 * [middle of the face from the left, eye line from the top, face size (about the distance from the eyes to the chin)].
 * Measured with a face-landmark detector. FacePhoto uses this to put everyone's eyes on the same line at the same size.
 * A photo that isn't listed uses DEFAULT_FACE, which suits a normal head-and-shoulders portrait.
 */
export type Face = readonly [centerX: number, eyeY: number, size: number];

export const DEFAULT_FACE: Face = [50, 42, 25];

export const FACES: Readonly<Record<string, Face>> = {
  "/images/team/aaron-lerner.jpg": [50, 40, 23],
  "/images/team/adam-rahrich.jpg": [49.9, 40, 22.7],
  "/images/team/aibel-jomon.jpg": [49.9, 40, 23.3],
  "/images/team/alex-lugo-2.jpg": [49.9, 40.1, 23.1],
  "/images/team/angelo-reyes.jpg": [49.8, 40.1, 22.8],
  "/images/team/ashish-malhotra.jpg": [49.8, 40, 23.2],
  "/images/team/braden-meuth.jpg": [50.1, 40, 22.9],
  "/images/team/cole-swank.jpg": [50.3, 40, 23],
  "/images/team/davi-araujo.jpg": [50.1, 40, 23.1],
  "/images/team/evan-kobes.jpg": [49.9, 40, 23],
  "/images/team/fabrizio-compean.jpg": [49.9, 40, 22.8],
  "/images/team/fernando-rodriguez.jpg": [50.1, 40, 23.1],
  "/images/team/garrett-sugg.jpg": [50.2, 40, 23.1],
  "/images/team/gavin-ordway.jpg": [49.6, 40, 22.7],
  "/images/team/grant-smith.jpg": [49.9, 40.1, 22.8],
  "/images/team/hayden-kaiser.jpg": [49.5, 25.2, 16.9],
  "/images/team/ivanna-rueda.jpg": [50, 40, 22.9],
  "/images/team/joseph-harb.jpg": [50, 40, 22.9],
  "/images/team/josh-emmet.jpg": [50.1, 40, 23.1],
  "/images/team/kevin-chen.jpg": [49.9, 40.1, 23],
  "/images/team/madeline-holmes.jpg": [50, 40, 22.9],
  "/images/team/michael-coggins.jpg": [49.8, 40, 23.1],
  "/images/team/oswaldo-alvarado.jpg": [50, 40, 23],
  "/images/team/owen-smith.jpg": [49.9, 40.1, 22.6],
  "/images/team/prat-prakash.jpg": [49.9, 39.8, 23.5],
  "/images/team/shiv-nair.jpg": [50.3, 40, 23.1],
  "/images/team/shriyans-muthyala.jpg": [50, 40, 23],
  "/images/team/vann-murray.jpg": [50.1, 40, 23.1],
};
