import { createContext, useContext } from 'react';

export const HiddenTasksContext = createContext(null);

export function useHiddenTasks() {
    const context = useContext(HiddenTasksContext);
    if (!context) {
        throw new Error('useHiddenTasks должен использоваться внутри HiddenTasksProvider');
    }
    return context;
}
