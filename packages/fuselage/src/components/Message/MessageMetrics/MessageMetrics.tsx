import type { MessageMetricsPartContract } from './MessageMetrics.contract';
import { MetricsFrame } from './MessageMetrics.frames';
import { ariaAndDataAttributes } from '../../../helpers/ariaAndDataAttributes';
import { cx } from '../../../helpers/composeClassNames';
import { pickWebInteractionHandlers } from '../../../helpers/pickWebInteractionHandlers';
import { pickWebPressHandlers } from '../../../helpers/pickWebPressHandlers';
import type { WebInteractiveDivProps } from '../../../types/WebAttributes';
import { PressTarget } from '../../PressTarget';

export { MetricsFrame } from './MessageMetrics.frames';

export type MessageMetricsProps = WebInteractiveDivProps<MessageMetricsPartContract>;

const MessageMetrics = (props: MessageMetricsProps) => (
	<PressTarget press={props}>
		<MetricsFrame
			className={cx('rcx-message-metrics__content-wrapper', props.className)}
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
		</MetricsFrame>
	</PressTarget>
);

export default MessageMetrics;
