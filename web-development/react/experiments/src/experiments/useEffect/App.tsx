import { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Counter mounted');
  }, []);

  useEffect(() => {
    console.log('Counter rendered');
  });

  useEffect(() => {
    console.log('Count changed:', count);
  }, [count]);

  function incrementCount() {
    setCount((prev) => prev + 1);
  }

  return (
    <>
      <h2>Counter</h2>
      <button onClick={incrementCount}>Count: {count}</button>
    </>
  );
}

function UserList() {
  interface User {
    id: number;
    name: string;
  }

  const [users, setUsers] = useState<User[]>(() => {
    const storedUsers = getUsersFromLocalStorage();

    return storedUsers ? storedUsers : [];
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch the users on mount
  useEffect(() => {
    if (users.length > 0) {
      setLoading(false);
      return;
    }

    fetchUsers();
  }, []);

  // Save users to local storage every time it changes
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  async function fetchUsers() {
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users',
      );

      if (!response.ok) {
        throw new Error('Failed to fetch users. Check the console.');
      }

      const data: User[] = await response.json();

      setUsers(
        data.map((user) => {
          return { id: user.id, name: user.name };
        }),
      );
    } catch (error) {
      error instanceof Error
        ? setError(error.message)
        : setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  function getUsersFromLocalStorage() {
    const users = localStorage.getItem('users');

    return users ? JSON.parse(users) : null;
  }

  return (
    <>
      <h2>Users</h2>
      {loading && <span>Loading users...</span>}
      {error && <span>{error}</span>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name} </li>
        ))}
      </ul>
    </>
  );
}

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  });

  return (
    <>
      <h2>Timer</h2>
      <span>Timer: {seconds}</span>
    </>
  );
}

export default function App() {
  return (
    <>
      <Counter />
      <UserList />
      <Timer />
    </>
  );
}
