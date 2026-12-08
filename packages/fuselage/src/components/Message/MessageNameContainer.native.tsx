import type { ReactNode } from 'react';

import type { MessagePartContract } from './Message.contract';
import { NameContainerFrame } from './MessageNameContainer.frames';

export { NameContainerFrame } from './MessageNameContainer.frames';

export type MessageNameContainerProps = MessagePartContract & {
	className?: string;
	children?: ReactNode;
};

function MessageNameContainer({ children }: MessageNameContainerProps) {
	return <NameContainerFrame>{children}</NameContainerFrame>;
}

export default MessageNameContainer;
