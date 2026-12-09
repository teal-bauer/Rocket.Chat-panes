import { Box } from '@rocket.chat/fuselage';

import MessageHighlightProvider from '../MessageList/providers/MessageHighlightProvider';
import Thread from '../contextualBar/Threads/Thread';
import { DateListProvider } from '../providers/DateListProvider';
import { SelectedMessagesProvider } from '../providers/SelectedMessagesProvider';

/** What the contextual bar would show for a thread, filling a pane. */
const ThreadPane = ({ tmid }: { tmid: string }) => (
	<MessageHighlightProvider>
		<DateListProvider>
			<SelectedMessagesProvider>
				<Box display='flex' flexDirection='column' width='full' height='full' minWidth={0}>
					<Thread tmid={tmid} />
				</Box>
			</SelectedMessagesProvider>
		</DateListProvider>
	</MessageHighlightProvider>
);

export default ThreadPane;
