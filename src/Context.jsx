import {
  createContext,
  useState,
  useContext,
} from "react";
import { initialFruits } from "./data/fruits";
import { initialFilters } from "./data/filters";

const StoreContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useStoreContext = () => {
  return useContext(StoreContext);
};

export const StoreContextProvider = ({ children }) => {
  const [fruits, setFruits] = useState(initialFruits);
  const [filters, setFilters] = useState(initialFilters);

  return (
    <StoreContext.Provider value={{ fruits, setFruits, filters, setFilters }}>
      {children}
    </StoreContext.Provider>
  );
};

