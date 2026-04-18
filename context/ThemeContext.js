import React, { createContext } from "react";
import colors from "../theme/colors";

export const ThemeContext = createContext({ colors });

export function ThemeProvider({ children }) {
  return (
    <ThemeContext.Provider value={{ colors }}>{children}</ThemeContext.Provider>
  );
}
