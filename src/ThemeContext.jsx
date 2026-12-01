import { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider(props){
    /*     
    return (
        <ThemeContext.Provider value={{ theme:'dark' }} >
            {props.children}
        </ThemeContext.Provider>        
    )
    */
    const [theme, setTheme] = useState('dark');
    return (
        <ThemeContext.Provider value={{ theme, setTheme }} >
            {props.children}
        </ThemeContext.Provider>
        
    )
}