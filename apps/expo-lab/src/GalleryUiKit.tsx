import { Message, MessageContainer, MessageHeader, MessageLeftContainer, MessageName, MessageTimestamp } from '@rocket.chat/fuselage';
import { UiKitMessage } from '@rocket.chat/fuselage-ui-kit';

import { AppAvatar } from './AppAvatar';
import { Cell } from './GalleryContent';
import { mockAvatar } from './mockData';
import { samplePayloads } from './uikit/payloads';

export function UiKitContent() {
	return (
		<Cell name='Messages — UiKit' column bleed>
			{samplePayloads.map(({ name, blocks }) => (
				<Message key={name}>
					<MessageLeftContainer>
						<AppAvatar url={mockAvatar('apps.bot')} />
					</MessageLeftContainer>
					<MessageContainer>
						<MessageHeader>
							<MessageName>Apps Bot</MessageName>
							<MessageTimestamp>12:36</MessageTimestamp>
						</MessageHeader>
						<UiKitMessage blocks={blocks} onAction={(a) => console.log('uikit action', a)} />
					</MessageContainer>
				</Message>
			))}
		</Cell>
	);
}
