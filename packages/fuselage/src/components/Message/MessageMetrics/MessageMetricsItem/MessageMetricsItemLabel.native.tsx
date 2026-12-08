import type { ReactNode } from 'react';

import { LabelFrame } from './MessageMetricsItemLabel.frames';
import type { MessageMetricsPartContract } from '../MessageMetrics.contract';

export { LabelFrame } from './MessageMetricsItemLabel.frames';

export type MessageMetricsItemLabelProps = MessageMetricsPartContract & {
	className?: string;
	children?: ReactNode;
};

const MessageMetricsItemLabel = ({ children }: MessageMetricsItemLabelProps) => <LabelFrame>{children}</LabelFrame>;

export default MessageMetricsItemLabel;
