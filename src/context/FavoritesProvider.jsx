import { useEffect, useState } from 'react';
import { FavoritesContext } from './favoritesContext';

const FAVORITES_STORAGE_KEY = 'favorites';

function loadFavoriteIds() {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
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
        return tasks.filter(task => task.favorite).map(task => task.id);
    } catch {
        return [];
    }
}

function FavoritesProvider({ children }) {
    const [favoriteIds, setFavoriteIds] = useState(loadFavoriteIds);

    useEffect(() => {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    }, [favoriteIds]);

    function isFavorite(id) {
        return favoriteIds.includes(id);
    }

    function addToFavorites(id) {
        setFavoriteIds(ids => ids.includes(id) ? ids : [...ids, id]);
    }

    function removeFromFavorites(id) {
        setFavoriteIds(ids => ids.filter(favoriteId => favoriteId !== id));
    }

    function toggleFavorite(id) {
        setFavoriteIds(ids => ids.includes(id)
            ? ids.filter(favoriteId => favoriteId !== id)
            : [...ids, id]);
    }

    function clearFavorites() {
        setFavoriteIds([]);
    }

    const value = {
        favoriteIds,
        isFavorite,
        addToFavorites,
        removeFromFavorites,
        toggleFavorite,
        clearFavorites
    };

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
}

export default FavoritesProvider;
