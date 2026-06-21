import React from 'react'
import { Button } from './ui/button'
import { GoTrash } from 'react-icons/go'

type TaskCardProps = {
  id: number;
  title: string;
  description: string;
  isComplete: boolean;
  onDelete: () => void;
  onMarkComplete: () => void;
  onEdit: () => void;
}

function TaskCard({ id, title, description, isComplete, onDelete, onMarkComplete, onEdit }: TaskCardProps) {
  return (
    <div className='flex justify-between border border-gray-500 p-4 m-2 text-start'>
      <div>
        <h3 className={`font-bold text-lg ${isComplete ? "line-through text-gray-400" : ""}`}>
          {title}
        </h3>
        <p className={isComplete ? "text-gray-400" : ""}>{description}</p>
      </div>

      {/* Actions */}
      <span className="flex gap-2 items-center">
        <Button
          variant="default"
          size="sm"
          className={`cursor-pointer ${isComplete ? "bg-gray-500" : "bg-blue-500"} text-white`}
          onClick={onMarkComplete}
        >
          {isComplete ? "Mark Incomplete" : "Mark Complete"}
        </Button>
        <Button variant="outline" size="sm" className='text-white cursor-pointer' onClick={onEdit}>
          Edit
        </Button>
        <Button variant='ghost' size='icon' onClick={onDelete}>
          <GoTrash />
        </Button>
      </span>
    </div>
  )
}

export default TaskCard