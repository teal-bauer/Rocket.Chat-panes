import { useContext } from 'react';

import type { MessagePartContract } from './Message.contract';
import { MessageHeaderContext } from './MessageContext';
import { NameContainerFrame } from './MessageNameContainer.frames';
import { ariaAndDataAttributes } from '../../helpers/ariaAndDataAttributes';
import { cx } from '../../helpers/composeClassNames';
import { pickWebInteractionHandlers } from '../../helpers/pickWebInteractionHandlers';
import { pickWebPressHandlers } from '../../helpers/pickWebPressHandlers';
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
			</NameContainerFrame>
		</PressTarget>
	);
}

export default MessageNameContainer;
