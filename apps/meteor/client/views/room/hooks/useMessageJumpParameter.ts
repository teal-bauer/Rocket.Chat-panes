import { useSearchParameter } from '@rocket.chat/ui-contexts';

import { usePane } from '../panes/PaneContext';

/** The message the address asks to jump to. It belongs to the routed room, which is the focused pane's room. */
export const useMessageJumpParameter = (): string | undefined => {
	const msg = useSearchParameter('msg');
	const pane = usePane();
	return pane && !pane.focused ? undefined : msg;
};
