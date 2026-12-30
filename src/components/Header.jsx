import React, { useEffect, useRef, useState } from 'react'
import TaskList from './TaskList'

const Header = () => {
    const ref = useRef(null)
    const [taskInput, setTaskInput] = useState('')
    // const [task, setTask] = useState([])
    const [task, setTask] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });
    const [filter, setFilter] = useState('All')

    function inputField(e) {
        setTaskInput(e.target.value);
    }

    // function for adding new task
    function addTask() {
        if (taskInput.trim() === '') {
            return;
        }
        setTask([...task, {
            id: crypto.randomUUID(),
            title: taskInput,
            completed: false,
        }]);
        setTaskInput('')
    }

    // function for removing task
    function deleteTask(id) {
        setTask(prev => prev.filter(item => item.id !== id));
    }

    // checking condditon
    function condition(id) {
        setTask(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, completed: !item.completed }
                    : item
            )
        );
    }

    // filter button logic
    const filteredTasks = task.filter(item => {
        if (filter === "All") {
            return true;
        }

        if (filter === "Active") {
            return !item.completed;
        }

        if (filter === "Completed") {
            return item.completed;
        }
    });

    // clear all data 
    function clearTasks() {
        setTask([])

    }

    // set data | Local Storage
    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(task));
    }, [task]);

    const totalTasks = task.length;
    const activeTasks = task.filter(item => !item.completed).length;
    const completedTasks = task.filter(item => item.completed).length;

    return (
        <div className='px-16 py-16 bg-gray-100 h-screen '>
            <div>
                <h1 className='font-bold text-2xl'>Manage your Daily Tasks</h1>
            </div>

            {/* input div */}
            <div className='flex items-center gap-4 my-10 '>
                <div className='border-2 w-1/3 py-2 rounded flex justify-between px-4'>
                    <input
                        value={taskInput}
                        onChange={inputField}
                        onKeyDown={(e) => e.key === 'Enter' && addTask()}
                        ref={ref}
                        className='px-4 rounded w-96 focus:outline-1 focus:outline-gray-400'
                        placeholder='Add New Tasks...'
                        type="text" />
                    <button
                        onClick={addTask}
                        className='font-bold text-3xl active:scale-95 hover:cursor-pointer'>+</button>
                </div>

                <div>
                    <button
                        disabled={task.length === 0}
                        onClick={clearTasks}
                        className='bg-red-500 text-white font-bold px-2 py-1 rounded active:scale-95 cursor-pointer'
                    >Clear All Tasks
                    </button>
                </div>
            </div>


            {/* heading */}

            <div className='h-auto px-2'>
                <h1 className=' text-lg font-semibold'>All Active Tasks Completed</h1>
                <div className='flex gap-5 items-center py-6'>

                    <button
                        onClick={() => setFilter('All')}
                        className='px-2 rounded-xl bg-gray-200 outline-1 active:scale-95 cursor-pointer'
                    >All</button>
                    <button
                        onClick={() => setFilter('Active')}
                        className='px-2 rounded-xl bg-gray-200 outline-1 active:scale-95 cursor-pointer'
                    >Active</button>
                    <button
                        onClick={() => setFilter('Completed')}
                        className='px-2 rounded-xl bg-gray-200 outline-1 active:scale-95 cursor-pointer'
                    >Completed</button>
                </div>
            </div>

            {/* border */}
            <div className='border-t border-gray-500 p-4'></div>

            {/* Task list */}
            <TaskList
                work={filteredTasks}
                condition={condition}
                deleteTask={deleteTask}
                totalTasks={totalTasks}
                activeTasks={activeTasks}
                completedTasks={completedTasks}
            />

        </div>
    )
}

export default Header
