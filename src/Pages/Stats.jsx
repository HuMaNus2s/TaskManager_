import { PRIORITIES } from '../consts';

function Stats({tasks}) {
    const completed = tasks.filter(task => task.completed).length;
    const active = tasks.length - completed;
    return (
        <>
            <main className="container">
                <h1>Статистика</h1>
                <div className="stats">
                    <div>
                        <h2>{tasks.length}</h2>
                        <p>Всего задач</p>
                    </div>
                    <div>
                        <h2>{active}</h2>
                        <p>Активные</p>
                    </div>
                    <div>
                        <h2>{completed}</h2>
                        <p>Завершенные</p>
                    </div>
                </div>
                <h2>По важности</h2>
                <div className="stats">
                    {PRIORITIES.map(item => {
                        const total = tasks.filter(task => task.priority === item.value).length;
                        const done = tasks.filter(task =>
                            task.priority === item.value && task.completed
                        ).length;
                        return (
                            <div key={item.value}>
                                <h2>{total}</h2>
                                <p>{item.label}</p>
                                <p className="stats-note">выполнено: {done}</p>
                            </div>
                        );
                    })}
                </div>
            </main>
        </>
    );
}

export default Stats;
