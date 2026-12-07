import strokeTokens from '@rocket.chat/fuselage-tokens/dist/stroke.json';
import type { HTMLAttributes } from 'react';
import { Pressable } from 'react-native';

import { Icon } from '../../Icon';

const stroke = strokeTokens.light;

export type MessageReactionActionProps = HTMLAttributes<HTMLDivElement>;

const MessageReactionAction = ({ className: _className, onClick }: MessageReactionActionProps) => (
	<Pressable
		onPress={onClick as any}
		style={{
			flexDirection: 'row',
			alignItems: 'center',
			justifyContent: 'center',
			paddingHorizontal: 6,
			paddingVertical: 2,
			borderRadius: 12,
			borderWidth: 1,
			borderColor: stroke.light,
		}}
		accessibilityRole='button'
	>
		<Icon name='emoji-plus' size='x16' />
	</Pressable>
);

export default MessageReactionAction;
