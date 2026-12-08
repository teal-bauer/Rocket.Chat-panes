import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { Linking, Pressable, Text } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type FieldLinkProps = CommonAttributes & {
	children?: ReactNode;
	href?: string;
	onPress?: () => void;
};

const font = fontTokens.light;

function FieldLink({ children, href, onPress, testID }: FieldLinkProps) {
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
					color: font.info,
					fontSize: 12,
					lineHeight: 16,
					fontWeight: '400',
					marginVertical: 2,
					textDecorationLine: 'underline',
				}}
			>
				{children}
			</Text>
		</Pressable>
	);
}

export default FieldLink;
