function FavoriteButton({ isFavorite, onToggle }) {
    return (
        <button
            type='button'
            className={isFavorite ? 'favorite-button active-favorite' : 'favorite-button'}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            onClick={onToggle}
        >
            {isFavorite ? 'В избранном' : 'В избранное'}
        </button>
    );
}

export default FavoriteButton;
