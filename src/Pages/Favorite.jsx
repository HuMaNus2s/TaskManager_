import TaskList from '../components/TaskList';
import { useFavorites } from '../context/favoritesContext';
import { useHiddenTasks } from '../context/hiddenTasksContext';

function Favorite({tasks, updateTask, deleteTask, toggleTask}) {
    const { favoriteIds } = useFavorites();
    const { isHidden } = useHiddenTasks();
    const favoritedTasks = tasks.filter(task =>
        favoriteIds.includes(task.id) && !isHidden(task.id)
    );

    return (
        <>
            <main className="container">
                <h1>Избранное</h1>
                <div className="stats">
                    <div>
                        <h2>{favoritedTasks.length}</h2>
                        <p>Избранные</p>
                    </div>
                    <div>
                        <h2>{tasks.length}</h2>
                        <p>Всего задач</p>
                    </div>
                </div>
                <TaskList
                    tasks={favoritedTasks}
                    updateTask={updateTask}
                    deleteTask={deleteTask}
                    toggleTask={toggleTask}
                    emptyMessage='В избранном пока нет задач'
                />
            </main>
        </>
    );
}

export default Favorite;
