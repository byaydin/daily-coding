import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import UseEffect from '@experiments/useEffect/App';
import UseRef from '@experiments/useRef/App';
import ImpureComponents from '@experiments/impure-components/App';
import UseState from '@experiments/useState/App';
import UseContext from '@experiments/useContext/App';

import './main.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <UseEffect /> */}
    {/* <UseRef /> */}
    {/* <ImpureComponents /> */}
    {/* <UseState /> */}
    <UseContext />
  </StrictMode>,
);
