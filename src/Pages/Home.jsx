import { useState } from 'react';

import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useHiddenTasks } from '../context/hiddenTasksContext';
import { PRIORITIES } from '../consts';

const STATUS_FILTERS = [
    { value: 'all', label: 'Все' },
    { value: 'active', label: 'Активные' },
    { value: 'completed', label: 'Завершенные' },
];

function Home({tasks, addTask, updateTask, deleteTask, toggleTask, clearTasks}) {

    const [statusFilter, setStatusFilter] = useState('all');
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [search, setSearch] = useState('');
    const { isHidden } = useHiddenTasks();

    const visibleTasks = tasks.filter(task => !isHidden(task.id));

    const searchValue = search.trim().toLowerCase();
    const filteredTasks = visibleTasks.filter(task => {
        if (statusFilter === 'active' && task.completed) return false;
        if (statusFilter === 'completed' && !task.completed) return false;
        if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
        if (searchValue !== '' && !task.title.toLowerCase().includes(searchValue)) return false;
        return true;
    })
    return (
        <>
            <main className="container">
                <h1>Мои задачи</h1>
                <TaskForm addTask={addTask}/>
                <div className='search'>
                    <input
                        type="search"
                        placeholder='Поиск задач по названию'
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <div className='filters'>
                    <span className='filters-label'>Статус:</span>
                    {STATUS_FILTERS.map(item =>
                        <button
                            key={item.value}
                            className={statusFilter === item.value ? 'active' : ''}
                            onClick={() => setStatusFilter(item.value)}
                        >
                            {item.label}
                        </button>
                    )}
                </div>
                <div className='filters'>
                    <span className='filters-label'>Важность:</span>
                    <button
                        className={priorityFilter === 'all' ? 'active' : ''}
                        onClick={() => setPriorityFilter('all')}
                    >
                        Все
                    </button>
                    {PRIORITIES.map(item =>
                        <button
                            key={item.value}
                            className={priorityFilter === item.value ? 'active' : ''}
                            onClick={() => setPriorityFilter(item.value)}
                        >
                            {item.label}
                        </button>
                    )}
                </div>
                <div className='tasks-panel'>
                    <p className='tasks-count'>Найдено задач: {filteredTasks.length}</p>
                    {tasks.length > 0 && (
                        <button
                            className='clear-all'
                            title='Удалить все задачи'
                            onClick={clearTasks}
                        >
                            Очистить все
                        </button>
                    )}
                </div>
                <TaskList 
                    tasks={filteredTasks}
                    updateTask={updateTask}
                    deleteTask={deleteTask}
                    toggleTask={toggleTask}
                />
            </main>
        </>
    );
}

export default Home;
