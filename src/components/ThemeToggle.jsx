function ThemeToggle({ theme, onToggleTheme }) {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const label = nextTheme === 'light' ? 'Светлая тема' : 'Тёмная тема';

    return (
        <button
            className='theme-toggle'
            type='button'
            onClick={onToggleTheme}
            aria-label={label}
            title={label}
        >
            {theme === 'dark' ? '☀' : '🌙'}
        </button>
    );
}

export default ThemeToggle;