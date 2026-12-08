import type { ReactNode } from 'react';

import { AvatarRowFrame } from './MessageMetricsItemAvatarRow.frames';
import type { MessageMetricsPartContract } from '../MessageMetrics.contract';

export { AvatarRowFrame } from './MessageMetricsItemAvatarRow.frames';

export type MessageMetricsItemProps = MessageMetricsPartContract & {
	className?: string;
	children?: ReactNode;
};

const MessageMetricsItemAvatarRow = ({ children }: MessageMetricsItemProps) => <AvatarRowFrame>{children}</AvatarRowFrame>;

export default MessageMetricsItemAvatarRow;
