import type { IRoom } from '@rocket.chat/core-typings';
import { isPrivateRoom, isPublicRoom, isTeamRoom } from '@rocket.chat/core-typings';
import { Box } from '@rocket.chat/fuselage';
import { useTranslation, useRouter, useRoomToolbox } from '@rocket.chat/ui-contexts';

import MarkdownText from '../../../components/MarkdownText';
import { useCanEditRoom } from '../contextualBar/Info/hooks/useCanEditRoom';
import { usePane } from '../panes/PaneContext';

export type RoomTopicProps = {
	room: IRoom;
};

const kindOf = (room: IRoom) => {
	if (room.prid) {
		return 'Discussion';
	}
	if (isTeamRoom(room)) {
		return isPrivateRoom(room) ? 'Private_Team' : 'Team';
	}
	if (room.t === 'd') {
		return (room.uids?.length ?? 0) > 2 ? 'Group_conversation' : 'Direct_Message';
	}
	if (room.t === 'l') {
		return 'Omnichannel';
	}
	return isPrivateRoom(room) ? 'Private_Channel' : 'Channel';
};

const RoomTopic = ({ room }: RoomTopicProps) => {
	const t = useTranslation();
	const canEdit = useCanEditRoom(room);
	const router = useRouter();
	const inPane = !!usePane();
	const { openTab } = useRoomToolbox();

	const currentRoute = router.getLocationPathname();
	const href = isTeamRoom(room) ? `${currentRoute}/team-info` : `${currentRoute}/channel-settings`;

	const { topic } = room;
	const canEditTopic = canEdit && (isPublicRoom(room) || isPrivateRoom(room));

	// A pane has no room name in its header (the tab carries it), so without a topic it says what the room is instead.
	if (!topic && !canEditTopic) {
		return inPane ? (
			<Box color='hint' withTruncatedText>
				{[t(kindOf(room)), room.usersCount && room.t !== 'd' ? `${room.usersCount} ${t('Members')}` : undefined]
					.filter(Boolean)
					.join(' · ')}
			</Box>
		) : null;
	}

	if (!topic && canEditTopic) {
		const tab = isTeamRoom(room) ? 'team-info' : 'channel-settings';

		return (
			<Box
				is='a'
				href={inPane ? undefined : href}
				tabIndex={0}
				style={{ cursor: 'pointer' }}
				onClick={inPane ? () => openTab(tab) : undefined}
				onKeyDown={inPane ? (event: React.KeyboardEvent) => event.key === 'Enter' && openTab(tab) : undefined}
			>
				{t('Add_topic')}
			</Box>
		);
	}

	return <MarkdownText color='default' parseEmoji={true} variant='inlineWithoutBreaks' withTruncatedText content={topic} />;
};

export default RoomTopic;
