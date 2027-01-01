import { useContext } from 'react';
import NameContext from './NameContext';

export default function ComponentD() {
  const name = useContext(NameContext);

  return (
    <div className='component-box'>
      <h1>Component D</h1>
      <span>Name: {name}</span>
    </div>
  );
}
