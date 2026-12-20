import { useState } from 'react';
import { getPriorityLabel, PRIORITIES } from '../consts';
import { useFavorites } from '../context/favoritesContext';
import { useHiddenTasks } from '../context/hiddenTasksContext';
import FavoriteButton from './FavoriteButton';

function TaskItem({task, updateTask, deleteTask, toggleTask}) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(task.title);
    const [priority, setPriority] = useState(task.priority);
    const { isFavorite, toggleFavorite } = useFavorites();
    const { isHidden, toggleHidden } = useHiddenTasks();

    const canManage = Boolean(updateTask || deleteTask || toggleTask);
    const hidden = isHidden(task.id);

    function startEditing() {
        if (!updateTask) return;
        setTitle(task.title);
        setPriority(task.priority);
        setIsEditing(true);
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!updateTask || title.trim() === '') return;
        updateTask(task.id, title.trim(), priority);
        setIsEditing(false);
    }

    if (isEditing && canManage && updateTask) {
        return (
            <form onSubmit={handleSubmit} className="task-item task-edit-form">
                <input
                    type="text"
                    placeholder='Название задачи'
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />
                <select
                    aria-label='Важность задачи'
                    value={priority}
                    onChange={e => setPriority(e.target.value)}
                >
                    {PRIORITIES.map(item =>
                        <option key={item.value} value={item.value}>
                            {item.label}
                        </option>
                    )}
                </select>
                <div className="task-item-button">
                    <button type='submit'>Сохранить</button>
                    <button type='button' onClick={() => setIsEditing(false)}>Отмена</button>
                </div>
            </form>
        );
    }

    return (
        <>
            <div className="task-item">
                <div className="task-item-info">
                    <span className={task.completed ? 'task-title completed' : 'task-title'}>
                        {task.title}
                    </span>
                    <span className={`priority-badge priority-${task.priority}`}>
                        {getPriorityLabel(task.priority)}
                    </span>
                </div>
                {canManage && (
                    <div className="task-item-button">
                        {toggleTask && (
                            <button onClick={() => toggleTask(task.id)}>
                                {task.completed ? 'Вернуть' : 'Готово'}
                            </button>
                        )}
                        <FavoriteButton
                            isFavorite={isFavorite(task.id)}
                            onToggle={() => toggleFavorite(task.id)}
                        />
                        {updateTask && (
                            <button onClick={startEditing}>Изменить</button>
                        )}
                        <button
                            title={hidden ? 'Вернуть задачу в общий список' : 'Убрать задачу из общего списка'}
                            onClick={() => toggleHidden(task.id)}
                        >
                            {hidden ? 'Вернуть в список' : 'Скрыть задачу'}
                        </button>
                        {deleteTask && (
                            <button onClick={() => deleteTask(task.id)}>Удалить</button>
                        )}
                    </div>
                )}
            </div>
        </>
    ) 
}

export default TaskItem;