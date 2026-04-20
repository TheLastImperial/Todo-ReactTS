import { ThemeMode } from "./ThemeMode";

export const NavBar = ()=> {

    return <nav className="navbar bg-body-tertiary fixed-top">
            <div className="container-fluid">
                <div className="form-check form-switch">
                    <ThemeMode />
                </div>
            </div>
        </nav>
};
