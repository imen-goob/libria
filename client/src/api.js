// Adresse du back-end (en ligne, on la change avec la variable VITE_API_URL)
export const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

// petit utilitaire : affiche un prix  (ex: 12,50 €)
export const money = (n) => (Number(n) || 0).toFixed(2).replace(".", ",") + " €";
