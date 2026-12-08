import type { ReactNode } from 'react';

import type { MessageReactionContract } from './MessageReactions.contract';
import { ReactionFrame } from './MessageReaction.frames';
import { PressTarget } from '../../PressTarget';

export { ReactionFrame } from './MessageReaction.frames';

export type MessageReactionProps = MessageReactionContract & {
	onClick?: () => void;
	className?: string;
	children?: ReactNode;
};

function MessageReaction({ mine, children, onClick, onPress }: MessageReactionProps) {
	return (
		<PressTarget press={{ onPress: onPress ?? onClick }}>
			<ReactionFrame mine={!!mine}>{children}</ReactionFrame>
		</PressTarget>
	);
}

export default MessageReaction;
