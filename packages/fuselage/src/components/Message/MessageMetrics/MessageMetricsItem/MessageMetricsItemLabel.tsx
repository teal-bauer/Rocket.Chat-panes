import { LabelFrame } from './MessageMetricsItemLabel.frames';
import { ariaAndDataAttributes } from '../../../../helpers/ariaAndDataAttributes';
import { cx } from '../../../../helpers/composeClassNames';
import { pickWebInteractionHandlers } from '../../../../helpers/pickWebInteractionHandlers';
import { pickWebPressHandlers } from '../../../../helpers/pickWebPressHandlers';
import type { WebInteractiveDivProps } from '../../../../types/WebAttributes';
import { PressTarget } from '../../../PressTarget';
import type { MessageMetricsPartContract } from '../MessageMetrics.contract';

export { LabelFrame } from './MessageMetricsItemLabel.frames';

export type MessageMetricsItemLabelProps = WebInteractiveDivProps<MessageMetricsPartContract>;

const MessageMetricsItemLabel = (props: MessageMetricsItemLabelProps) => (
	<PressTarget press={props} text>
		<LabelFrame
			className={cx('rcx-message-metrics__item-label', props.className)}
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
		</LabelFrame>
	</PressTarget>
);

export default MessageMetricsItemLabel;
