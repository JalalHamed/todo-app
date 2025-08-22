import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';
import { z } from 'zod';
import { addTodo } from './api';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
});

export default function AddTodoForm() {
  const [title, setTitle] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (title: string) => addTodo(title),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      setTitle('');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse({ title });
    if (!result.success) {
      alert(result.error.errors[0].message);
      return;
    }
    mutation.mutate(title);
  };

  return (
    <form onSubmit={handleSubmit} className='mb-4 flex gap-2'>
      <input
        type='text'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder='Add new todo'
        className='border p-2 flex-1 rounded'
      />
      <button
        type='submit'
        className='bg-blue-500 text-white px-4 py-2 rounded'
      >
        Add
      </button>
    </form>
  );
}
