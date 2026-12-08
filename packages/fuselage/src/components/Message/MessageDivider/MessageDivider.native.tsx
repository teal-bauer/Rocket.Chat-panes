import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import strokeTokens from '@rocket.chat/fuselage-tokens/dist/stroke.json';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import type { CommonAttributes } from '../../../types/Attributes.contract';

export type MessageDividerProps = CommonAttributes & {
	children?: ReactNode;
	unreadLabel?: string;
};

const font = fontTokens.light;
const stroke = strokeTokens.light;

function Bar({ unread }: { unread?: boolean }) {
	return (
		<View
			style={{
				flexGrow: 1,
				height: 1,
				backgroundColor: unread ? stroke.error : stroke.extraLight,
			}}
		/>
	);
}

function MessageDivider({ children, unreadLabel, testID }: MessageDividerProps) {
	return (
		<View
			testID={testID}
			accessibilityRole='none'
			style={{
				flexDirection: 'row',
				alignItems: 'center',
				paddingHorizontal: 20,
			}}
		>
			{children && (
				<>
					<Bar unread={!!unreadLabel} />
					<Text
						style={{
							marginVertical: 8,
							paddingHorizontal: 8,
							color: font.default,
							fontSize: 12,
							lineHeight: 16,
							fontWeight: '700',
						}}
					>
						{children}
					</Text>
				</>
			)}
			<Bar unread={!!unreadLabel} />
			{unreadLabel && (
				<Text
					style={{
						paddingStart: 8,
						color: font.danger,
						fontSize: 12,
						lineHeight: 16,
						fontWeight: '700',
					}}
				>
					{unreadLabel}
				</Text>
			)}
		</View>
	);
}

export default MessageDivider;
