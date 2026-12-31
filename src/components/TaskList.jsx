import { Trash, SquarePen } from 'lucide-react'

const TaskList = ({ work, condition, deleteTask, totalTasks, activeTasks, completedTasks }) => {
    return (
        <div>

            <div className='pb-10'>
                {work.map((list, index) =>
                    <div key={index} className='flex justify-between items-center w-1/3 border-b border-gray-300 px-6 py-2 list-none'>

                        <div className='flex gap-1'>
                            <input
                                checked={list.completed}
                                onChange={() => condition(list.id)}
                                type="checkbox"
                            />
                            <li className={list.completed ? 'line-through' : 'no-underline'}>{list.title}</li>
                        </div>

                        <div
                            className='flex gap-3 items-center'
                        >
                            <SquarePen
                                className='active:scale-95 cursor-pointer'
                                size={18} />
                            <Trash
                                onClick={() => deleteTask(list.id)}
                                className='active:scale-95 cursor-pointer'
                                size={18} />
                        </div>

                    </div>

                )}
            </div>

            {/* border */}
            <div className='border-t border-gray-500 py-4'></div>

            {/* Stats */}
            <div className='flex gap-5 px-4 font-semibold text-gray-900'>
                <span className='pr-6 border-r'>Total: {totalTasks} </span>
                <span className='pr-6 border-r'>Active: {activeTasks} </span>
                <span>Done: {completedTasks} </span>
            </div>
        </div >
    )
}

export default TaskList
