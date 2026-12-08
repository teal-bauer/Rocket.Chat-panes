import type { MessageHighlightContract } from './Message.contract';
import { HighlightFrame } from './MessageHighlight.frames';
import { cx, cxx } from '../../helpers/composeClassNames';
import { renderTarget } from '../../helpers/renderTarget';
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
				render={renderTarget('span', props)}
			>
				{props.children}
			</HighlightFrame>
		</PressTarget>
	);
}

export default MessageHighlight;
