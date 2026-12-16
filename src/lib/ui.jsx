import { createContext, useContext, useMemo, useState } from 'react';

const Ctx = createContext(null);
export const useUI = () => useContext(Ctx);

// shared state for the pieces that talk to each other: the command palette
export function UIProvider({ children }) {
  const [palette, setPalette] = useState(false);
  const value = useMemo(() => ({ palette, setPalette }), [palette]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
