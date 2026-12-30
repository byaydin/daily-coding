// External libraries
import { Check, Trash, PenLine } from 'lucide-react';

// Types
import type { Todo } from '@interfaces/todo.interface';

// Components
import Button from '@components/Button/Button';

// Styles
import styles from './TodoItem.module.css';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  return (
    <article className={`${styles.task} ${todo.completed && styles.completed}`}>
      <label className={styles.taskContent}>
        <input
          className={styles.status}
          type='checkbox'
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className={styles.checkbox}></span>
        <span className={styles.title}>{todo.title}</span>
      </label>

      <div className={styles.taskActions}>
        <Button
          className={styles.edit}
          variant='primary'
          onClick={() => onEdit(todo.id)}
        >
          <PenLine size={16} strokeWidth={2} />
          Edit
        </Button>
        <Button
          className={styles.delete}
          variant='danger'
          onClick={() => onDelete(todo.id)}
        >
          <Trash size={16} strokeWidth={2} />
          Delete
        </Button>
      </div>
    </article>
  );
}

export default TodoItem;
