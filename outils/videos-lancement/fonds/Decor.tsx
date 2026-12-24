import React from "react";
import { AbsoluteFill, getInputProps, Img, staticFile } from "remotion";
/** Le fond du film : une image fixe, derrière tout le reste. Avec `{"nu":true}`, le film sort sur transparent et le fond se pose après. */
export const Decor: React.FC = () => (getInputProps() as { nu?: boolean }).nu ? null : <AbsoluteFill><Img src={staticFile("fond.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></AbsoluteFill>;
