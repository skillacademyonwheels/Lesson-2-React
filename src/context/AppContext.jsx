import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
    const [theme, setTheme] = useState('light');

    function resetChat() {
        // Reset any chat/form state here
    }

    return (
        <AppContext.Provider value={{ theme, setTheme, resetChat }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    return useContext(AppContext);
}
