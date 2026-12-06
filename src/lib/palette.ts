import { createContext, useContext } from "react";

export interface PaletteControls {
  open: () => void;
}

export const PaletteContext = createContext<PaletteControls>({ open: () => undefined });

export const usePalette = () => useContext(PaletteContext);
