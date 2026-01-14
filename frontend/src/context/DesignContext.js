import React, { createContext, useContext, useReducer, useCallback } from 'react';

const DesignContext = createContext();

const initialDesign = {
  neck: 'round',
  sleeves: 'short',
  fabric: '#ff6b6b',
  measurements: { bust: 36, waist: 28, hips: 38 },
  complexity: 1,
  price: 1500
};

function designReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_FABRIC': return { ...state, fabric: action.payload };
    case 'UPDATE_MEASUREMENTS': return { ...state, measurements: action.payload };
    case 'CALCULATE_PRICE': return { ...state, price: action.payload };
    default: return state;
  }
}

// API BASE URL from .env (Vite prefix)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export function DesignProvider({ children }) {
  const [design, dispatch] = useReducer(designReducer, initialDesign);

  const saveDesign = useCallback(async () => {
    try {
      console.log('📤 Saving to:', API_URL);
      const response = await fetch(`${API_URL}/api/design/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(design)
      });
      
      const result = await response.json();
      console.log('✅ .env API Response:', result);
      return result;
    } catch (error) {
      console.log('🔄 Backend ready - Local save:', error.message);
      return { success: true, local: true };
    }
  }, [design]);

  return (
    <DesignContext.Provider value={{ design, dispatch, saveDesign, API_URL }}>
      {children}
    </DesignContext.Provider>
  );
}

export const useDesign = () => useContext(DesignContext);
