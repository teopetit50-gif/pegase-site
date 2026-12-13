// Les images importées par la coquille (esbuild les sort comme fichiers : build.mjs, loader « file »).
declare module '*.png' {
  const adresse: string;
  export default adresse;
}
