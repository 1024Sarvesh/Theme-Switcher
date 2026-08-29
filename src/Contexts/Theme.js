import React, { useContext, createContext } from "react";

export const ThemeContext = createContext({
    themeMode: "light",
    darkTheme: () => { },
    lightTheme: () => { }
})  


export const ThemeProvider = ThemeContext.Provider

// create custom Hooks

export function useTheme(){
    return useContext(ThemeContext)
}