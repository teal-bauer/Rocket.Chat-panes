import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { Text } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type StatesSubtitleProps = CommonAttributes & {
	children?: ReactNode;
};

const font = fontTokens.light;

function StatesSubtitle({ children, testID }: StatesSubtitleProps) {
	return (
		<Text
			testID={testID}
			style={{
				width: '100%',
				maxWidth: 462,
				marginBottom: 24,
				textAlign: 'center',
				color: font.secondaryInfo,
				fontSize: 16,
				lineHeight: 24,
				fontWeight: '400',
			}}
		>
			{children}
		</Text>
	);
}

export default StatesSubtitle;
