// import { createContext, useContext, useEffect, useState } from "react";

// export default function ThemeContext() {
//   const ThemeContext = createContext();
//   function ThemeProvider({ children }) {
//     const [isDark, setIsDark] = useState(false);
//     useEffect(() => {
//       document.documentElement.classList.toggle("dark", isDark);
//     }, [isDark]);
//     const toggleTheme = () => {
//       setIsDark((prev) => !prev);
//     };

//     return (
//       <div>
//         <ThemeContext.Provider value={{ isDark, toggleTheme }}>
//           {children}
//         </ThemeContext.Provider>
//       </div>
//     );
//   }
//   return useContext(ThemeContext);
// }

// const ThemeContext = createContext();
// export function ThemeProvider({ children }) {
//   const [isDark, setIsDark] = useState(false);
//   useEffect(() => {
//     document.documentElement.classList.toggle("dark", isDark);
//   }, [isDark]);
//   const toggleTheme = () => {
//     setIsDark((prev) => !prev);
//   };
//   return (
//     <ThemeContext.Provider value={{ isDark, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// }

// export function useTheme() {
//   return useContext(ThemeContext);
// }
