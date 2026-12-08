import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { Text } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type FieldErrorProps = CommonAttributes & {
	children?: ReactNode;
};

const font = fontTokens.light;

function FieldError({ children, testID }: FieldErrorProps) {
	return (
		<Text
			testID={testID}
			accessibilityRole='alert'
			style={{
				color: font.danger,
				fontSize: 12,
				lineHeight: 16,
				fontWeight: '400',
				marginVertical: 2,
			}}
		>
			{children}
		</Text>
	);
}

export default FieldError;
