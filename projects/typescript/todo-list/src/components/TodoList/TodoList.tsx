// External libraries
import { Plus } from 'lucide-react';

// React
import { useState } from 'react';

// Types
import type { Todo } from '@interfaces/todo.interface';

// Styles
import styles from './TodoList.module.css';

// Components
import Input from '@components/Input/Input';
import Modal from '@components/Modal/Modal';
import Button from '@components/Button/Button';
import TodoItem from '@components/TodoItem/TodoItem';

type ModalType = 'add' | 'edit' | 'delete' | null;

interface TodoListProps {
  todosData?: Todo[];
}

function TodoList({ todosData = [] }: TodoListProps) {
  // Todos data
  const [todos, setTodos] = useState<Todo[]>(todosData);

  // Active modal
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  // Selected todo
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);

  // Open modal
  function openModal(modalType: ModalType) {
    if (modalType && activeModal != modalType) {
      setActiveModal(modalType);
    }
  }

  // Close modal
  function closeModal() {
    setActiveModal(null);
  }

  // Add task
  function handleAddTask() {
    const input = document.getElementById('add-task-input') as HTMLInputElement;

    if (input && input.value.trim()) {
      setTodos((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          title: input.value.trim(),
          completed: false,
        },
      ]);
    }
  }

  // Delete task
  function handleDelete(id: string) {
    const todo = todos.find((item) => item.id === id);
    if (!todo) throw new Error(`Failed to find Todo (${id})`);

    setSelectedTodo((prev) => todo);
    openModal('delete');
  }

  // Confirm delete
  function confirmDelete() {
    if (!selectedTodo) return;

    setTodos((prev) => prev.filter((item) => item.id !== selectedTodo.id));

    setSelectedTodo(null);
    closeModal();
  }

  // Cancel delete
  function cancelDelete() {
    setSelectedTodo(null);
    closeModal();
  }

  // Edit task
  function handleEdit(id: string) {
    const todo = todos.find((item) => item.id === id);
    if (!todo) throw new Error(`Failed to find Todo (${id})`);

    setSelectedTodo((prev) => todo);
    openModal('edit');
  }

  // Confirm edit
  function confirmEdit() {
    const input = document.getElementById(
      'edit-task-title-input',
    ) as HTMLInputElement;

    if (!selectedTodo || !input.value.trim()) return;

    setTodos((prev) =>
      prev.map((item) =>
        item.id === selectedTodo.id
          ? { ...selectedTodo, title: input.value.trim() }
          : item,
      ),
    );

    setSelectedTodo(null);
    closeModal();
  }

  // Cancel edit
  function cancelEdit() {
    setSelectedTodo(null);
    closeModal();
  }

  // Toggle task
  function handleToggle(id: string) {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  // All TodoItems
  const todoItems = todos.map((todo) => {
    return (
      <TodoItem
        key={todo.id}
        todo={todo}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    );
  });

  return (
    <>
      <section className={styles.todoList}>
        <div className={styles.heading}>
          <div>
            <h1>My Tasks</h1>
            <p>Manage your daily tasks and stay organized.</p>
          </div>

          <Button
            onClick={() => {
              openModal('add');
            }}
          >
            <Plus /> Add Task
          </Button>
        </div>

        <div className={styles.content}>
          {todoItems.length !== 0 ? (
            todoItems
          ) : (
            <p className={styles.emptyMessage}>
              No tasks yet. Add your first task!
            </p>
          )}
        </div>
      </section>

      {activeModal === 'add' && (
        <Modal title='Add task' onClose={closeModal}>
          <Input
            type='text'
            id='add-task-input'
            label='Task title'
            placeholder='Whats need to be done?'
          />
          <Button onClick={handleAddTask}>Add task</Button>
        </Modal>
      )}

      {activeModal === 'delete' && (
        <Modal title='Delete task' onClose={closeModal}>
          <p>Are you sure you want to delete this task?</p>
          <Button variant='danger' onClick={confirmDelete}>
            Confirm
          </Button>
          <Button variant='secondary' onClick={cancelDelete}>
            Cancel
          </Button>
        </Modal>
      )}

      {activeModal === 'edit' && (
        <Modal title='Edit task' onClose={closeModal}>
          <Input
            id='edit-task-title-input'
            label='New title'
            defaultValue={selectedTodo?.title ?? ''}
          />
          <Button variant='primary' onClick={confirmEdit}>
            Confirm
          </Button>
          <Button variant='secondary' onClick={cancelEdit}>
            Cancel
          </Button>
        </Modal>
      )}
    </>
  );
}

export default TodoList;
