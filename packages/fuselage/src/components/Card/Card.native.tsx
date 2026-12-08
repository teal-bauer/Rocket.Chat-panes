import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import surfaceTokens from '@rocket.chat/fuselage-tokens/dist/surface.json';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type CardProps = CommonAttributes & {
	horizontal?: boolean;
	hero?: boolean;
	clickable?: boolean;
	children?: ReactNode;
	onPress?: () => void;
};

const font = fontTokens.light;
const surface = surfaceTokens.light;

function Card({ horizontal, hero, clickable, children, onPress, testID }: CardProps) {
	const padding = hero ? 28 : horizontal ? 12 : 20;
	const gap = horizontal ? 16 : 24;

	const style = {
		flexDirection: horizontal ? ('row' as const) : ('column' as const),
		flexWrap: horizontal ? ('wrap' as const) : ('nowrap' as const),
		alignItems: horizontal ? ('center' as const) : ('stretch' as const),
		padding,
		gap,
		borderRadius: 8,
		backgroundColor: surface.light,
	};

	if (clickable || onPress) {
		return (
			<Pressable testID={testID} onPress={onPress} style={style}>
				{children}
			</Pressable>
		);
	}

	return (
		<View testID={testID} style={style}>
			{children}
		</View>
	);
}

export default Card;
