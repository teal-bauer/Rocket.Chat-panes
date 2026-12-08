import type { ReactNode } from 'react';

import type { MessageHighlightContract } from './Message.contract';
import { HighlightFrame } from './MessageHighlight.frames';

export { HighlightFrame } from './MessageHighlight.frames';

export type MessageHighlightProps = MessageHighlightContract & {
	className?: string;
	children?: ReactNode;
};

function MessageHighlight({ variant = 'other', children }: MessageHighlightProps) {
	return <HighlightFrame tone={variant}>{children}</HighlightFrame>;
}

export default MessageHighlight;
