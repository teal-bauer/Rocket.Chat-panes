import type { MessageReactionActionContract } from './MessageReactions.contract';
import { ActionFrame } from './MessageReactionAction.frames';
import { Icon } from '../../Icon';
import { PressTarget } from '../../PressTarget';

export { ActionFrame } from './MessageReactionAction.frames';

export type MessageReactionActionProps = MessageReactionActionContract & {
	onClick?: () => void;
	className?: string;
};

const MessageReactionAction = ({ onClick, onPress }: MessageReactionActionProps) => (
	<PressTarget press={{ onPress: onPress ?? onClick }}>
		<ActionFrame>
			<Icon name='emoji-plus' size='x16' />
		</ActionFrame>
	</PressTarget>
);

export default MessageReactionAction;
