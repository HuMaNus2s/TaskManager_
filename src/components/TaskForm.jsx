import { useRef, useState } from 'react';
import { DEFAULT_PRIORITY, PRIORITIES } from '../consts';

function TaskForm({ addTask }) {
    const [title, setTitle ] = useState('');
    const [priority, setPriority] = useState(DEFAULT_PRIORITY);
    const inputRef = useRef(null);

    function handleSubmit(e) {
        e.preventDefault();
        if ( title.trim() === '') return;
        addTask(title.trim(), priority);
        setTitle('');
        setPriority(DEFAULT_PRIORITY);
    }

    function clearTitle() {
        setTitle('');
        inputRef.current?.focus();
    }

    return (
        <>
            <form onSubmit={handleSubmit} className='form'>
                <div className='input-clearable'>
                    <input 
                        ref={inputRef}
                        type="text" 
                        placeholder='Введите новую задачу'
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                    />
                    {title !== '' && (
                        <button
                            type='button'
                            className='input-clear'
                            aria-label='Очистить поле'
                            title='Очистить'
                            onClick={clearTitle}
                        >
                            x
                        </button>
                    )}
                </div>
                <select
                    className='priority-select'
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
                <button type='submit'>Добавить</button>
            </form>
        </>
    );
}

export default TaskForm;