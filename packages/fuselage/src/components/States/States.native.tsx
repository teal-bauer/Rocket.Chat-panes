import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type StatesProps = CommonAttributes & {
	children?: ReactNode;
};

const font = fontTokens.light;

function States({ children, testID }: StatesProps) {
	return (
		<View
			testID={testID}
			style={{
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				padding: 16,
			}}
		>
			{children}
		</View>
	);
}

export default States;
