import type { Todo } from '@interfaces/todo.interface';

export const todosData: Todo[] = [
  {
    id: crypto.randomUUID(),
    title: 'Welcome! Add your first task 😀',
    completed: false,
  },
];
