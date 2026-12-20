import TaskItem from '../components/TaskItem';

function TaskList({tasks, updateTask, deleteTask, toggleTask, emptyMessage = 'Задачи не найдены'}) {
    if (tasks.length === 0) {
        return <p className='task-empty'>{emptyMessage}</p>;
    }
    return (
        <div className='task-list'>
            {tasks.map(task => 
            <TaskItem 
                task={task} 
                key={task.id}
                updateTask={updateTask}
                deleteTask={deleteTask}
                toggleTask={toggleTask}
            />)}
        </div>
    )
}

export default TaskList;