import type { MessageReactionActionContract } from './MessageReactions.contract';
import { ActionFrame } from './MessageReactionAction.frames';
import { ariaAndDataAttributes } from '../../../helpers/ariaAndDataAttributes';
import { cx } from '../../../helpers/composeClassNames';
import { pickWebInteractionHandlers } from '../../../helpers/pickWebInteractionHandlers';
import { pickWebPressHandlers } from '../../../helpers/pickWebPressHandlers';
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
				render={
					<div
						{...ariaAndDataAttributes(props)}
						{...pickWebInteractionHandlers(props)}
						{...pickWebPressHandlers(props)}
						ref={props.ref}
						id={props.id}
						title={props.title}
						role={role}
						tabIndex={tabIndex}
					/>
				}
			>
				<Icon name='emoji-plus' size='x16' />
			</ActionFrame>
		</PressTarget>
	);
};

export default MessageReactionAction;
