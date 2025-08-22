import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';

export default function App() {
  return (
    <div className='container mx-auto p-4'>
      <h1 className='text-2xl font-bold mb-4'>Todo Application</h1>
      <AddTodoForm />
      <TodoList />
    </div>
  );
}
