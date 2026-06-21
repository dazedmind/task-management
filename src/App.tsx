import { Button } from './components/ui/button'
import TaskCard from './components/TaskCard'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { taskService, type CreateTaskBody, type UpdateTaskBody } from "./services/taskService";
import SearchHeader from './components/SearchHeader'
import { toast } from 'sonner';

export default function App() {
  const queryClient = useQueryClient();
  const [openModal, setOpenModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState<number | null>(null); 
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");

  // GET
  const { data: tasks, isLoading, isError } = useQuery({
    queryKey: ["tasks"],
    queryFn: taskService.getAll,
  });

  // FILTERING AND SEARCH
  const filteredTasks = tasks
  ?.filter((task) => {
    if (filter === "active") return !task.isComplete;
    if (filter === "inactive") return task.isComplete;
    return true;
  })
  .filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  )
  .sort((a, b) => {
    // completed tasks always go to the bottom
    if (a.isComplete !== b.isComplete) return a.isComplete ? 1 : -1;
    // within each group, sort by most recently added (highest id first)
    return b.id - a.id;
  });

  // POST
  const createTask = useMutation({
    mutationFn: (body: CreateTaskBody) => taskService.create(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  // PUT
  const updateTask = useMutation({
    mutationFn: ({ id, body }: { id: number; body: Partial<UpdateTaskBody> }) =>
      taskService.update(id, body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  // DELETE
  const deleteTask = useMutation({
    mutationFn: (id: number) => taskService.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });

  const handleCreateNewTask = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);

  const handleAddTask = () => {
    if (!title.trim()) {
      toast.error("Task name cannot be blank.");
      return;
    }
  
    if (!description.trim()) {
      toast.error("Task description cannot be blank.");
      return;
    }
    createTask.mutate(
      { title, description },
      {
        onSuccess: () => {
          setTitle("");
          setDescription("");
          setOpenModal(false);
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.error || "Failed to create task.");
        }
      }
    );
  };

  const handleOpenEditModal = (id: number, currentTitle: string, currentDescription: string) => {
    setEditId(id);
    setEditTitle(currentTitle);
    setEditDescription(currentDescription);
    setOpenEditModal(true);
  };

  const handleUpdateTask = () => {
    if (!editId) return;
  
    if (!editTitle.trim()) {
      toast.error("Task name cannot be blank.");
      return;
    }
  
    if (!editDescription.trim()) {
      toast.error("Task description cannot be blank.");
      return;
    }
  
    updateTask.mutate(
      { id: editId, body: { title: editTitle, description: editDescription } },
      {
        onSuccess: () => {
          setEditId(null);
          setEditTitle("");
          setEditDescription("");
          setOpenEditModal(false);
        },
        onError: (error: any) => {
          toast.error(error?.response?.data?.error || "Failed to update task.");
        }
      }
    );
  };

  const handleMarkComplete = (id: number, isComplete: boolean) => {
    updateTask.mutate({ id, body: { isComplete: !isComplete } });
  };

  const handleDeleteTask = (id: number) => {
    deleteTask.mutate(id); 
  };

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong.</p>;

  return (
    <>
      <section id="searchbox" className='flex flex-col gap-4 p-4'>
        <div className="w-full">
          {/* SEARCH HEADER */}
          <SearchHeader
            onNewTask={handleCreateNewTask}
            search={search}
            onSearch={setSearch}
            filter={filter}
            onFilter={setFilter}
          />

          {/* CREATE MODAL */}
          {openModal &&
            <div className='flex gap-4 bg-gray-800 p-4'>
              <span className='flex-col w-full gap-2 space-y-4'>
                <input name="title" type="text" placeholder='Task Name' className='w-full bg-gray-600 p-2' value={title} onChange={(e) => setTitle(e.target.value)} />
                <textarea name='description' placeholder="Task Description" className='w-full bg-gray-600 p-2' value={description} onChange={(e) => setDescription(e.target.value)} />
              </span>
              <Button variant='default' onClick={handleAddTask} className='bg-blue-500 text-white cursor-pointer' disabled={createTask.isPending}>
                {createTask.isPending ? "Adding..." : "Add Task"}
              </Button>
              <Button variant='outline' onClick={handleCloseModal}>Cancel</Button>
            </div>
          }

          {/* EDIT MODAL */}
          {openEditModal &&
            <div className='flex gap-4 bg-gray-800 p-4'>
              <span className='flex-col w-full gap-2 space-y-4'>
                <input name="title" type="text" placeholder='Task Name' className='w-full bg-gray-600 p-2' value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                <textarea name='description' placeholder="Task Description" className='w-full bg-gray-600 p-2' value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
              </span>
              <Button variant='default' onClick={handleUpdateTask} className='bg-blue-500 text-white cursor-pointer' disabled={updateTask.isPending}>
                {updateTask.isPending ? "Saving..." : "Save Changes"}
              </Button>
              <Button variant='outline' onClick={() => setOpenEditModal(false)}>Cancel</Button>
            </div>
          }
        </div>
      </section>

      <section id="tasklist" className='flex flex-col gap-1 p-4'>
        {filteredTasks?.map((task) => (
          <TaskCard
            key={task.id}
            id={task.id}
            title={task.title}
            description={task.description}
            isComplete={task.isComplete}
            onMarkComplete={() => handleMarkComplete(task.id, task.isComplete)}
            onEdit={() => handleOpenEditModal(task.id, task.title, task.description)}
            onDelete={() => handleDeleteTask(task.id)}
          />
        ))}
      </section>
    </>
  )
}