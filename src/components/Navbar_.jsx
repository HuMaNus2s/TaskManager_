import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

function Navbar({ theme, onToggleTheme }) {
    return (
        <nav className='header'>
            <h2 className='logo'>TaskManager</h2>
            <div className='hotbar'>
                <Link className='btn' to="/">Главная</Link>
                <Link className='btn' to="/stats">Статистика</Link>
                <Link className='btn' to="/favorite">Избранное</Link>
                <Link className='btn' to="/hidden">Скрытые</Link>
            </div>
            <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
        </nav>
    ) 
}

export default Navbar;