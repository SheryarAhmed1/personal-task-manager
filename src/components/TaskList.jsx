import React from 'react'
import { Trash } from 'lucide-react'

const lists = [
    { id: 1, task: 'Learning React Hooks' },
    { id: 2, task: 'Practice useReducer' },
    { id: 3, task: 'Build TaskFlow UI' },
]

const TaskList = () => {
    return (
        <div className=''>
        
            <div className='pb-10'>
                {lists.map((list) =>
                    <div key={list.id} className='flex justify-between items-center w-1/3 border-b border-gray-300 px-6 py-2'>
                        <li className=''>{list.task}</li><Trash className='active:scale-95 cursor-pointer' size={18} />
                    </div>

                )}
            </div>

            {/* border */}
            <div className='border-t border-gray-500 py-4'></div>

            {/* Stats */}
            <div className='flex gap-5 px-4 font-semibold text-gray-900'>
                <span className='pr-6 border-r'>Total: {lists.length} </span>
                <span className='pr-6 border-r'>Active: 1 </span>
                <span>Done: 1 </span>
            </div>
        </div>
    )
}

export default TaskList
