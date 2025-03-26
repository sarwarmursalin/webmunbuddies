import { createContext, useRef, useState } from "react";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [token, setToken] = useState(undefined);
  const loggedInUser = useRef(undefined);

  const value = {
    token: "",
    setToken,
    loggedInUser,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider;
