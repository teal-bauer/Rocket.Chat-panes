import type { MessageReactionContract } from './MessageReactions.contract';
import { ReactionFrame } from './MessageReaction.frames';
import { ariaAndDataAttributes } from '../../../helpers/ariaAndDataAttributes';
import { cx } from '../../../helpers/composeClassNames';
import { pickWebInteractionHandlers } from '../../../helpers/pickWebInteractionHandlers';
import { pickWebPressHandlers } from '../../../helpers/pickWebPressHandlers';
import type { WebPressableDivProps } from '../../../types/WebBoundProps';
import { PressTarget } from '../../PressTarget';

export { ReactionFrame } from './MessageReaction.frames';

export type MessageReactionProps = WebPressableDivProps<MessageReactionContract> & { title?: string };

function MessageReaction(props: MessageReactionProps) {
	const { role = 'button', tabIndex = 0, mine } = props;

	return (
		<PressTarget press={{ ...props, role }}>
			<ReactionFrame
				mine={!!mine}
				className={cx('rcx-message-reactions__reaction', !!mine && 'rcx-message-reactions__reaction--mine', props.className)}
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
				{props.children}
			</ReactionFrame>
		</PressTarget>
	);
}

export default MessageReaction;
