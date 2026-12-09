import { useCallback, useEffect } from 'react';

import PaneRoom from './PaneRoom';
import PaneThread from './PaneThread';
import { parseView } from './views';
import { LegacyRoomManager } from '../../../lib/LegacyRoomManager';

type PaneViewProps = { view: string; width: number; onClose: (views: string[]) => void };

/** What a pane shows for its active view: a room, or a thread popped out of one. */
const PaneView = ({ view, width, onClose }: PaneViewProps) => {
	const { rid, tmid } = parseView(view);
	const close = useCallback(() => onClose([view]), [onClose, view]);
	useEffect(() => LegacyRoomManager.retain(rid), [rid]);

	return tmid ? <PaneThread rid={rid} tmid={tmid} width={width} onClose={close} /> : <PaneRoom rid={rid} />;
};

export default PaneView;
