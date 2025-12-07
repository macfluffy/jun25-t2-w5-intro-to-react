import {createContext, useContext, useState} from "react";

const ThemeContext = createContext();

function ThemeProvider({children}) {
    const [theme, setTheme] = useState("light");

    function toggleTheme() {
        setTheme((previousTheme) => (previousTheme === "light" ? "dark" : "light"));
    }

    const value = {theme, toggleTheme};

    return <ThemeContext.Provider value = {value}>{children}</ThemeContext.Provider>
}

function useTheme() {
    return useContext(ThemeContext);
}

export {
    ThemeProvider,
    useTheme
};