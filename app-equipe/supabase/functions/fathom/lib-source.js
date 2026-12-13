// Ce que la fonction fathom reprend de l'app, pour lire une fiche, une transcription et « La suite » d'un compte rendu
// exactement comme l'app : construit dans lib.js par construire.mjs (esbuild).
export { lireFiche, sansGras } from '../../../src/lib/audit.js';
export { lireTranscription, heureLisible, secondes } from '../../../src/lib/transcriptions.js';
export { planDepuisSuite } from '../../../src/lib/compte-rendu.js';
