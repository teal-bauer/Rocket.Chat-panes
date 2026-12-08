import type { ReactNode } from 'react';

import { ItemFrame } from './MessageMetricsItem.frames';
import type { MessageMetricsPartContract } from '../MessageMetrics.contract';

export { ItemFrame } from './MessageMetricsItem.frames';

export type MessageMetricsItemProps = MessageMetricsPartContract & {
	className?: string;
	children?: ReactNode;
};

const MessageMetricsItem = ({ children }: MessageMetricsItemProps) => <ItemFrame>{children}</ItemFrame>;

export default MessageMetricsItem;
