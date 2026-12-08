import { ItemFrame } from './MessageMetricsItem.frames';
import { ariaAndDataAttributes } from '../../../../helpers/ariaAndDataAttributes';
import { cx } from '../../../../helpers/composeClassNames';
import { pickWebInteractionHandlers } from '../../../../helpers/pickWebInteractionHandlers';
import { pickWebPressHandlers } from '../../../../helpers/pickWebPressHandlers';
import type { WebInteractiveDivProps } from '../../../../types/WebAttributes';
import { PressTarget } from '../../../PressTarget';
import type { MessageMetricsPartContract } from '../MessageMetrics.contract';

export { ItemFrame } from './MessageMetricsItem.frames';

export type MessageMetricsItemProps = WebInteractiveDivProps<MessageMetricsPartContract>;

const MessageMetricsItem = (props: MessageMetricsItemProps) => (
	<PressTarget press={props} text>
		<ItemFrame
			className={cx('rcx-message-metrics__item', props.className)}
			render={
				<div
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
		</ItemFrame>
	</PressTarget>
);

export default MessageMetricsItem;
