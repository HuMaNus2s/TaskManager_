import TaskList from '../components/TaskList';
import { useHiddenTasks } from '../context/hiddenTasksContext';

function Hidden({tasks, updateTask, deleteTask, toggleTask}) {
    const { isHidden, unhideAll } = useHiddenTasks();
    const hiddenTasks = tasks.filter(task => isHidden(task.id));
    const completed = hiddenTasks.filter(task => task.completed).length;

    return (
        <>
            <main className="container">
                <h1>Скрытые задачи</h1>
                {hiddenTasks.length > 0 && (
                    <div className='filters'>
                        <button onClick={unhideAll}>Вернуть все</button>
                    </div>
                )}
                <div className="stats">
                    <div>
                        <h2>{hiddenTasks.length}</h2>
                        <p>Скрытые</p>
                    </div>
                    <div>
                        <h2>{completed}</h2>
                        <p>Завершенные</p>
                    </div>
                    <div>
                        <h2>{hiddenTasks.length - completed}</h2>
                        <p>Активные</p>
                    </div>
                </div>
                <TaskList
                    tasks={hiddenTasks}
                    updateTask={updateTask}
                    deleteTask={deleteTask}
                    toggleTask={toggleTask}
                    emptyMessage='Скрытых задач нет'
                />
            </main>
        </>
    );
}

export default Hidden;
