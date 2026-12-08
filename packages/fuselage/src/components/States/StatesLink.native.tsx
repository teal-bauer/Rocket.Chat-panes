import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { Linking, Pressable, Text } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type StatesLinkProps = CommonAttributes & {
	children?: ReactNode;
	href?: string;
	onPress?: () => void;
};

const font = fontTokens.light;

function StatesLink({ children, href, onPress, testID }: StatesLinkProps) {
	const handlePress = () => {
		if (onPress) {
			onPress();
		} else if (href) {
			Linking.openURL(href);
		}
	};

	return (
		<Pressable testID={testID} onPress={handlePress}>
			<Text
				style={{
					marginVertical: 16,
					color: font.info,
					fontSize: 14,
					lineHeight: 20,
					fontWeight: '400',
					textDecorationLine: 'underline',
				}}
			>
				{children}
			</Text>
		</Pressable>
	);
}

export default StatesLink;
