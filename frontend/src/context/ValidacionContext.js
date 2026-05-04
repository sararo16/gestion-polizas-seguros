import { createContext, useContext } from "react";

// Definición de las Regex según los requisitos 
const REGEX_ID_POLIZA = /^ID\d{5}$/; 
const REGEX_MATRICULA = /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/;

export const ValidacionContext = createContext();

export function ValidacionProvider({ children }) {
  
  // Agrupamos las constantes de validación para el contexto
  const value = {
    REGEX_ID_POLIZA,
    REGEX_MATRICULA
  };

  return (
    <ValidacionContext.Provider value={value}>
      {children}
    </ValidacionContext.Provider>
  );
}

// Hook para acceder a las validaciones desde cualquier componente
export const useValidacion = () => {
  const context = useContext(ValidacionContext);
  if (!context) {
    throw new Error("useValidacion debe usarse dentro de un ValidacionProvider");
  }
  return context;
};