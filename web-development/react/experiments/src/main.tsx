import { createRoot } from 'react-dom/client';

import UseEffect from '@experiments/useEffect/App';

import './main.css';

createRoot(document.getElementById('root')!).render(
  <>
    <UseEffect />
  </>,
);
