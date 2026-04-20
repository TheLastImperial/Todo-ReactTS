import { useEffect, useState } from "react";

export const ThemeMode = () => {
    const [darkMode, setDarkMode ] = useState(true)
    useEffect(()=>{
        const body = document?.querySelector("body") as HTMLBodyElement;
        body.setAttribute(
            "data-bs-theme",
            darkMode ? "dark" : "light"
        );
    }, [darkMode]);

    return <>
        <input className="form-check-input"
            type="checkbox"
            role="switch"
            id="switchCheckChecked"
            onChange={()=> setDarkMode(mode => !mode)}
            checked={ darkMode }/>
        <label className="form-check-label" htmlFor="switchCheckChecked">
            Theme Mode
        </label>
    </>
}