import { useContext } from 'react';

import type { MessagePartContract } from './Message.contract';
import { MessageHeaderContext } from './MessageContext';
import { NameContainerFrame } from './MessageNameContainer.frames';
import { cx } from '../../helpers/composeClassNames';
import { renderTarget } from '../../helpers/renderTarget';
import type { WebInteractiveSpanProps } from '../../types/WebAttributes';
import { PressTarget } from '../PressTarget';

export { NameContainerFrame } from './MessageNameContainer.frames';

export type MessageNameContainerProps = WebInteractiveSpanProps<MessagePartContract>;

function MessageNameContainer(props: MessageNameContainerProps) {
	const inHeader = useContext(MessageHeaderContext);

	return (
		<PressTarget press={props} text>
			<NameContainerFrame
				inHeader={inHeader}
				pressable={props.role === 'button'}
				className={cx('rcx-message-header__name-container', props.className)}
				render={renderTarget('span', props)}
			>
				{props.children}
			</NameContainerFrame>
		</PressTarget>
	);
}

export default MessageNameContainer;
