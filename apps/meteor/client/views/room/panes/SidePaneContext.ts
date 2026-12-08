import { createContext, useContext } from 'react';

/** True below the pinned pane, which must not take over the URL or the "opened room". */
export const SidePaneContext = createContext(false);

export const useIsSidePane = (): boolean => useContext(SidePaneContext);
