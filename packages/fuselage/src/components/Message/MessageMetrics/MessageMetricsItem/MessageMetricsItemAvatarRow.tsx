import { AvatarRowFrame } from './MessageMetricsItemAvatarRow.frames';
import { cx } from '../../../../helpers/composeClassNames';
import { renderTarget } from '../../../../helpers/renderTarget';
import type { WebInteractiveDivProps } from '../../../../types/WebAttributes';
import { PressTarget } from '../../../PressTarget';
import type { MessageMetricsPartContract } from '../MessageMetrics.contract';

export { AvatarRowFrame } from './MessageMetricsItemAvatarRow.frames';

export type MessageMetricsItemProps = WebInteractiveDivProps<MessageMetricsPartContract>;

const MessageMetricsItemAvatarRow = (props: MessageMetricsItemProps) => (
	<PressTarget press={props}>
		<AvatarRowFrame className={cx('rcx-message-metrics__avatar-row', props.className)} render={renderTarget('div', props)}>
			{props.children}
		</AvatarRowFrame>
	</PressTarget>
);

export default MessageMetricsItemAvatarRow;
