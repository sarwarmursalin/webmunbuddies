import { createContext, useState } from "react";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [token, setToken] = useState(undefined);

  const value = {
    // token:
    //   "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJtYW11bmdtQGdtYWlsLmNvbSIsImV4cCI6MTc0Mjg2MjU5MiwiaWF0IjoxNzQyNzc2MTkyfQ.SCJmTZMpvD04Ih5cH91flG2V0QDOsZkNohNAfMxs6AY",
    token,
    setToken,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider;
