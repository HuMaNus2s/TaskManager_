import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar_';
import Home from './Pages/Home';
import Stats from './Pages/Stats';
import Favorite from './Pages/Favorite';
import Hidden from './Pages/Hidden';
import { useFavorites } from './context/favoritesContext';
import { useHiddenTasks } from './context/hiddenTasksContext';
import { DEFAULT_PRIORITY, isPriority } from './consts';
import './App.css'

function normalizeTask(task) {
  return {
    ...task,
    priority: isPriority(task.priority) ? task.priority : DEFAULT_PRIORITY
  };
}

function loadTasks() {
  const saved = localStorage.getItem('tasks');
  if (!saved) return [];
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.map(normalizeTask) : [];
  } catch {
    return [];
  }
}

function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [theme, setTheme] = useState(loadTheme);
  const { removeFromFavorites, clearFavorites } = useFavorites();
  const { removeFromHidden, unhideAll } = useHiddenTasks();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask (title, priority = DEFAULT_PRIORITY) {
    const newTask = {
      id: Date.now(),
      title: title,
      priority: isPriority(priority) ? priority : DEFAULT_PRIORITY,
      completed: false
    };
    setTasks([...tasks, newTask]);
  }

  function updateTask (id, title, priority) {
    setTasks(tasks.map(task =>
      task.id === id ? {
        ...task,
        title: title,
        priority: isPriority(priority) ? priority : DEFAULT_PRIORITY
      } : task
    ));
  }

  function deleteTask (id) {
    setTasks(tasks.filter(task => task.id !== id));
    removeFromFavorites(id);
    removeFromHidden(id);
  }

  function clearTasks () {
    if (tasks.length === 0) return;
    if (!window.confirm('Удалить все задачи? Это действие нельзя отменить.')) return;
    setTasks([]);
    clearFavorites();
    unhideAll();
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? {...task, completed: !task.completed}
      : task
    ))
  }

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme(currentTheme => currentTheme === 'dark' ? 'light' : 'dark')}
      />
      <Routes>
        <Route
          path="/"
          element={<Home 
            tasks={tasks}
            addTask={addTask}
            updateTask={updateTask}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            clearTasks={clearTasks}
          />}
        />
        <Route
          path="/stats"
          element={<Stats 
            tasks={tasks}
          />}
        />
        <Route
          path="/favorite"
          element={<Favorite 
            tasks={tasks}
            updateTask={updateTask}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
          />}
        />
        <Route
          path="/hidden"
          element={<Hidden
            tasks={tasks}
            updateTask={updateTask}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
          />}
        />
      </Routes>
    </>
  )
}

export default App
