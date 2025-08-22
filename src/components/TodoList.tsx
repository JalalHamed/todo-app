import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { deleteTodo, fetchTodos, toggleTodo } from './api';
import { setOrder } from './todosSlice';

export default function TodoList() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const order = useAppSelector((state) => state.todos.order);

  const { data: todos = [] } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  const toggleMutation = useMutation({
    mutationFn: toggleTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleToggle = (todo: any) => {
    toggleMutation.mutate(todo);
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;
    const newOrder: number[] = Array.from(
      order.length ? order : todos.map((t: any) => t.id)
    ) as number[];
    const [removed] = newOrder.splice(result.source.index, 1);
    newOrder.splice(result.destination.index, 0, removed);
    dispatch(setOrder(newOrder));
  };

  const orderedTodos = order.length
    ? order.map((id) => todos.find((t: any) => t.id === id)).filter(Boolean)
    : todos;

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId='todos'>
        {(provided) => (
          <ul
            {...provided.droppableProps}
            ref={provided.innerRef}
            className='space-y-2'
          >
            {orderedTodos.map((todo: any, index: number) => (
              <Draggable
                key={todo.id}
                draggableId={String(todo.id)}
                index={index}
              >
                {(provided) => (
                  <li
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className='flex justify-between items-center bg-white p-2 rounded shadow'
                  >
                    <span
                      onClick={() => handleToggle(todo)}
                      className={
                        todo.completed
                          ? 'line-through cursor-pointer'
                          : 'cursor-pointer'
                      }
                    >
                      {todo.todo}
                    </span>
                    <button
                      onClick={() => handleDelete(todo.id)}
                      className='text-red-500'
                    >
                      Delete
                    </button>
                  </li>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
}
