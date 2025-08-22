import axios from 'axios';

const API_BASE = 'https://dummyjson.com/todos';

export const fetchTodos = async () => {
  const res = await axios.get(API_BASE);
  return res.data.todos;
};

export const addTodo = async (title: string) => {
  const res = await axios.post(`${API_BASE}/add`, {
    todo: title,
    completed: false,
    userId: 1,
  });
  return res.data;
};

export const deleteTodo = async (id: number) => {
  await axios.delete(`${API_BASE}/${id}`);
  return id;
};

export const toggleTodo = async (todo: any) => {
  const res = await axios.put(`${API_BASE}/${todo.id}`, {
    completed: !todo.completed,
  });
  return res.data;
};
