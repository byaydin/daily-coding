import './main.css';
import { createRoot } from 'react-dom/client';

import StopWatch from '@exercises/stopwatch/App';

createRoot(document.getElementById('root')!).render(
  <>
    <StopWatch />
  </>,
);
