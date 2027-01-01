import { createContext } from 'react';

const NameContext = createContext<string | null>(null);

export default NameContext;
