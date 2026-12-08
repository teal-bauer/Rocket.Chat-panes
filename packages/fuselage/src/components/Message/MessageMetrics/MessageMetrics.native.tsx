import type { ReactNode } from 'react';

import type { MessageMetricsPartContract } from './MessageMetrics.contract';
import { MetricsFrame } from './MessageMetrics.frames';

export { MetricsFrame } from './MessageMetrics.frames';

export type MessageMetricsProps = MessageMetricsPartContract & {
	className?: string;
	children?: ReactNode;
};

const MessageMetrics = ({ children }: MessageMetricsProps) => <MetricsFrame>{children}</MetricsFrame>;

export default MessageMetrics;
