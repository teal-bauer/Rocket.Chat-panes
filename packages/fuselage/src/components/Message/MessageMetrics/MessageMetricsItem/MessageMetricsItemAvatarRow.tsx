import { AvatarRowFrame } from './MessageMetricsItemAvatarRow.frames';
import { ariaAndDataAttributes } from '../../../../helpers/ariaAndDataAttributes';
import { cx } from '../../../../helpers/composeClassNames';
import { pickWebInteractionHandlers } from '../../../../helpers/pickWebInteractionHandlers';
import { pickWebPressHandlers } from '../../../../helpers/pickWebPressHandlers';
import type { WebInteractiveDivProps } from '../../../../types/WebAttributes';
import { PressTarget } from '../../../PressTarget';
import type { MessageMetricsPartContract } from '../MessageMetrics.contract';

export { AvatarRowFrame } from './MessageMetricsItemAvatarRow.frames';

export type MessageMetricsItemProps = WebInteractiveDivProps<MessageMetricsPartContract>;

const MessageMetricsItemAvatarRow = (props: MessageMetricsItemProps) => (
	<PressTarget press={props}>
		<AvatarRowFrame
			className={cx('rcx-message-metrics__avatar-row', props.className)}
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
		</AvatarRowFrame>
	</PressTarget>
);

export default MessageMetricsItemAvatarRow;
