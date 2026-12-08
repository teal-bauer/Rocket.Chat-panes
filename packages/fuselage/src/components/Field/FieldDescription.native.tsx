import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { Text } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type FieldDescriptionProps = CommonAttributes & {
	children?: ReactNode;
};

const font = fontTokens.light;

function FieldDescription({ children, testID }: FieldDescriptionProps) {
	return (
		<Text
			testID={testID}
			style={{
				color: font.secondaryInfo,
				fontSize: 14,
				lineHeight: 20,
				fontWeight: '400',
				marginVertical: 2,
			}}
		>
			{children}
		</Text>
	);
}

export default FieldDescription;
