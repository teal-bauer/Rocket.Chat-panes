import type { MessageHighlightContract } from './Message.contract';
import { HighlightFrame } from './MessageHighlight.frames';
import { ariaAndDataAttributes } from '../../helpers/ariaAndDataAttributes';
import { cx, cxx } from '../../helpers/composeClassNames';
import { pickWebInteractionHandlers } from '../../helpers/pickWebInteractionHandlers';
import { pickWebPressHandlers } from '../../helpers/pickWebPressHandlers';
import type { WebInteractiveSpanProps } from '../../types/WebAttributes';
import { PressTarget } from '../PressTarget';

export { HighlightFrame } from './MessageHighlight.frames';

export type MessageHighlightProps = WebInteractiveSpanProps<MessageHighlightContract>;

function MessageHighlight(props: MessageHighlightProps) {
	const { variant = 'other', clickable } = props;

	return (
		<PressTarget press={props} text>
			<HighlightFrame
				tone={variant}
				pressable={!!clickable}
				className={cx(cxx('rcx-message__highlight')({ [variant]: true, clickable: !!clickable }), props.className)}
				render={
					<span
						{...ariaAndDataAttributes(props)}
						{...pickWebInteractionHandlers(props)}
						{...pickWebPressHandlers(props)}
						ref={props.ref}
						id={props.id}
						title={props.title}
						role={props.role}
						tabIndex={props.tabIndex}
					/>
				}
			>
				{props.children}
			</HighlightFrame>
		</PressTarget>
	);
}

export default MessageHighlight;
