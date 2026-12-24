import React from "react";
import { AbsoluteFill, getInputProps } from "remotion";
/** Le fond du film. Avec `{"nu":true}`, le film sort sur transparent et le fond se pose après, à l'assemblage. */
export const Decor: React.FC = () => (getInputProps() as { nu?: boolean }).nu ? null : <AbsoluteFill style={{ background: "#eef3f8" }} />;
