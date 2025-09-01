import React from 'react';

const TaskItem = ({ task, deleteTask, toggleTaskCompletion }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 fade-in">
      <div className="flex justify-between items-start">
        <div className="flex items-start">
          <button 
            className="complete-btn mr-3 mt-1" 
            onClick={() => toggleTaskCompletion(task._id, task.completed)}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className={`h-6 w-6 ${task.completed ? 'text-green-500' : 'text-gray-400'}`} 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
              />
            </svg>
          </button>
          <div className={task.completed ? 'task-completed' : ''}>
            <h3 className="font-medium text-gray-800">{task.title}</h3>
            {task.description && (
              <p className="text-gray-600 text-sm mt-1">{task.description}</p>
            )}
            <p className="text-xs text-gray-500 mt-2">Created: {formatDate(task.createdAt)}</p>
          </div>
        </div>
        <button 
          className="delete-btn text-red-500 hover:text-red-700"
          onClick={() => deleteTask(task._id)}
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-5 w-5" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" 
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskItem;