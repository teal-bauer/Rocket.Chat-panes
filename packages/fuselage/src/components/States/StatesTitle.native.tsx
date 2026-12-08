import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { Text } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type StatesTitleProps = CommonAttributes & {
	children?: ReactNode;
};

const font = fontTokens.light;

function StatesTitle({ children, testID }: StatesTitleProps) {
	return (
		<Text
			testID={testID}
			accessibilityRole='header'
			style={{
				marginBottom: 8,
				textAlign: 'center',
				color: font.default,
				fontSize: 20,
				lineHeight: 28,
				fontWeight: '700',
			}}
		>
			{children}
		</Text>
	);
}

export default StatesTitle;
