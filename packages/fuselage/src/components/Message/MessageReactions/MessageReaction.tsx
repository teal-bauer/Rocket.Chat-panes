import type { MessageReactionContract } from './MessageReactions.contract';
import { ReactionFrame } from './MessageReaction.frames';
import { cx } from '../../../helpers/composeClassNames';
import { renderTarget } from '../../../helpers/renderTarget';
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
				render={renderTarget('div', props, { role, tabIndex })}
			>
				{props.children}
			</ReactionFrame>
		</PressTarget>
	);
}

export default MessageReaction;
