import { useState } from "react";
import { ThemeContext, UserContext, LangContext } from "./context";

const AppProvider = ({ children }) => {


    //update with reducer
    // 1. create common state

    const initialState = {
        theme: "light",
        user: { name: "Naitik Gupta", age: 20 },
        lang: "en",
    };


    //3 create a single state and dispatch function
    const [state, dispatch] = useState(initialState);
  const [theme, setTheme] = useState("light");
  const [user, setUser] = useState({ name: "Naitik Gupta", age: 20 });
  const [lang, setLang] = useState("en");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <UserContext.Provider value={{ user, setUser }}>
        <LangContext.Provider value={{ lang, setLang }}>
          {children}
        </LangContext.Provider>
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
};

export default AppProvider;