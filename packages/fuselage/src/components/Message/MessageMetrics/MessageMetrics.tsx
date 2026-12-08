import type { MessageMetricsPartContract } from './MessageMetrics.contract';
import { MetricsFrame } from './MessageMetrics.frames';
import { cx } from '../../../helpers/composeClassNames';
import { renderTarget } from '../../../helpers/renderTarget';
import type { WebInteractiveDivProps } from '../../../types/WebAttributes';
import { PressTarget } from '../../PressTarget';

export { MetricsFrame } from './MessageMetrics.frames';

export type MessageMetricsProps = WebInteractiveDivProps<MessageMetricsPartContract>;

const MessageMetrics = (props: MessageMetricsProps) => (
	<PressTarget press={props}>
		<MetricsFrame className={cx('rcx-message-metrics__content-wrapper', props.className)} render={renderTarget('div', props)}>
			{props.children}
		</MetricsFrame>
	</PressTarget>
);

export default MessageMetrics;
