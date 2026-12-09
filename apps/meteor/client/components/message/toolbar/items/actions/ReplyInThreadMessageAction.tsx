import {
	type IMessage,
	type ISubscription,
	type IRoom,
	isOmnichannelRoom,
	isRoomFederated,
	isRoomNativeFederated,
} from '@rocket.chat/core-typings';
import { useSetting } from '@rocket.chat/ui-contexts';
import { useTranslation } from 'react-i18next';

import { useGoToThread } from '../../../../../views/room/hooks/useGoToThread';
import MessageToolbarItem from '../../MessageToolbarItem';

export type ReplyInThreadMessageActionProps = {
	message: IMessage;
	room: IRoom;
	subscription: ISubscription | undefined;
};

const ReplyInThreadMessageAction = ({ message, room, subscription }: ReplyInThreadMessageActionProps) => {
	const goToThread = useGoToThread();
	const threadsEnabled = useSetting('Threads_enabled', true);
	const { t } = useTranslation();

	if (!threadsEnabled || isOmnichannelRoom(room) || !subscription) {
		return null;
	}
	const isFederated = room && isRoomFederated(room);
	const isFederationBlocked = isFederated && !isRoomNativeFederated(room);

	if (isFederationBlocked) {
		return null;
	}

	return (
		<MessageToolbarItem
			id='reply-in-thread'
			icon='thread'
			title={t('Reply_in_thread')}
			onClick={(event) => {
				event.stopPropagation();
				goToThread({ rid: room._id, tmid: message.tmid || message._id });
			}}
		/>
	);
};

export default ReplyInThreadMessageAction;
