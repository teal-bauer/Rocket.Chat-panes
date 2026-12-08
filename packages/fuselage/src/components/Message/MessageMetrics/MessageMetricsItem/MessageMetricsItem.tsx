import { ItemFrame } from './MessageMetricsItem.frames';
import { cx } from '../../../../helpers/composeClassNames';
import { renderTarget } from '../../../../helpers/renderTarget';
import type { WebInteractiveDivProps } from '../../../../types/WebAttributes';
import { PressTarget } from '../../../PressTarget';
import type { MessageMetricsPartContract } from '../MessageMetrics.contract';

export { ItemFrame } from './MessageMetricsItem.frames';

export type MessageMetricsItemProps = WebInteractiveDivProps<MessageMetricsPartContract>;

const MessageMetricsItem = (props: MessageMetricsItemProps) => (
	<PressTarget press={props} text>
		<ItemFrame className={cx('rcx-message-metrics__item', props.className)} render={renderTarget('div', props)}>
			{props.children}
		</ItemFrame>
	</PressTarget>
);

export default MessageMetricsItem;
