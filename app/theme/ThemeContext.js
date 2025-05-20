import {createContext} from 'react';

// Create ThemeContext with default values
const ThemeContext = createContext({
  theme: 'light', // default theme
  toggleTheme: () => {}, // placeholder function
});

export default ThemeContext;
