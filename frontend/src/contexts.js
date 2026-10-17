import { createContext, useContext } from 'react';

export const ThemeContext = createContext();
export const UserContext = createContext();

export const useTheme = () => useContext(ThemeContext);
export const useUser = () => useContext(UserContext);
