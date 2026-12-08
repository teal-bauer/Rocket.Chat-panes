import { ActionFrame } from './MessageReactionAction.frames';
import type { MessageReactionActionContract } from './MessageReactions.contract';
import { cx } from '../../../helpers/composeClassNames';
import { renderTarget } from '../../../helpers/renderTarget';
import type { WebPressableDivProps } from '../../../types/WebBoundProps';
import { Icon } from '../../Icon';
import { PressTarget } from '../../PressTarget';

export { ActionFrame } from './MessageReactionAction.frames';

export type MessageReactionActionProps = WebPressableDivProps<MessageReactionActionContract> & { title?: string };

const MessageReactionAction = (props: MessageReactionActionProps) => {
	const { role = 'button', tabIndex = 0 } = props;

	return (
		<PressTarget press={{ ...props, role }}>
			<ActionFrame
				className={cx('rcx-message-reactions__reaction rcx-message-reactions__reaction--action', props.className)}
				render={renderTarget('div', props, { role, tabIndex })}
			>
				<Icon name='emoji-plus' size='x16' />
			</ActionFrame>
		</PressTarget>
	);
};

export default MessageReactionAction;
