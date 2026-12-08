import { LabelFrame } from './MessageMetricsItemLabel.frames';
import { cx } from '../../../../helpers/composeClassNames';
import { renderTarget } from '../../../../helpers/renderTarget';
import type { WebInteractiveDivProps } from '../../../../types/WebAttributes';
import { PressTarget } from '../../../PressTarget';
import type { MessageMetricsPartContract } from '../MessageMetrics.contract';

export { LabelFrame } from './MessageMetricsItemLabel.frames';

export type MessageMetricsItemLabelProps = WebInteractiveDivProps<MessageMetricsPartContract>;

const MessageMetricsItemLabel = (props: MessageMetricsItemLabelProps) => (
	<PressTarget press={props} text>
		<LabelFrame className={cx('rcx-message-metrics__item-label', props.className)} render={renderTarget('div', props)}>
			{props.children}
		</LabelFrame>
	</PressTarget>
);

export default MessageMetricsItemLabel;
