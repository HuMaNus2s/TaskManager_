import { useEffect, useState } from 'react';
import { HiddenTasksContext } from './hiddenTasksContext';

const HIDDEN_STORAGE_KEY = 'hiddenTasks';

function loadHiddenIds() {
    const saved = localStorage.getItem(HIDDEN_STORAGE_KEY);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) return parsed;
        } catch {
            return [];
        }
    }

    const savedTasks = localStorage.getItem('tasks');
    if (!savedTasks) return [];
    try {
        const tasks = JSON.parse(savedTasks);
        if (!Array.isArray(tasks)) return [];
        return tasks.filter(task => task.hidden).map(task => task.id);
    } catch {
        return [];
    }
}

function HiddenTasksProvider({ children }) {
    const [hiddenIds, setHiddenIds] = useState(loadHiddenIds);

    useEffect(() => {
        localStorage.setItem(HIDDEN_STORAGE_KEY, JSON.stringify(hiddenIds));
    }, [hiddenIds]);

    function isHidden(id) {
        return hiddenIds.includes(id);
    }

    function hideTask(id) {
        setHiddenIds(ids => ids.includes(id) ? ids : [...ids, id]);
    }

    function unhideTask(id) {
        setHiddenIds(ids => ids.filter(hiddenId => hiddenId !== id));
    }
    
    function removeFromHidden(id) {
        unhideTask(id);
    }

    function toggleHidden(id) {
        setHiddenIds(ids => ids.includes(id)
            ? ids.filter(hiddenId => hiddenId !== id)
            : [...ids, id]);
    }

    function unhideAll() {
        setHiddenIds([]);
    }

    const value = {
        hiddenIds,
        isHidden,
        hideTask,
        unhideTask,
        removeFromHidden,
        toggleHidden,
        unhideAll
    };

    return (
        <HiddenTasksContext.Provider value={value}>
            {children}
        </HiddenTasksContext.Provider>
    );
}

export default HiddenTasksProvider;
