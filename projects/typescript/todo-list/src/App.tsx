// Data
import { todosData } from '@data/todos.data';

// Components
import Header from '@components/Header/Header';
import Footer from '@components/Footer/Footer';
import TodoList from '@components/TodoList/TodoList';

function App() {
  return (
    <>
      <Header />
      <main>
        <TodoList todosData={todosData} />
      </main>
      <Footer />
    </>
  );
}

export default App;
