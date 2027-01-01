import ComponentB from './ComponentB';
import NameContext from './NameContext';

export default function ComponentA() {
  return (
    <NameContext.Provider value='Alex'>
      <div className='component-box'>
        <h1>Component A</h1>
        <ComponentB />
      </div>
    </NameContext.Provider>
  );
}
