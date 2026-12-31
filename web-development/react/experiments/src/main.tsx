import { createRoot } from 'react-dom/client';

import UseEffect from '@experiments/useEffect/App';
import UseRef from '@experiments/useRef/App';

import './main.css';

createRoot(document.getElementById('root')!).render(
  <>
    {/* <UseEffect /> */}
    <UseRef />
  </>,
);
