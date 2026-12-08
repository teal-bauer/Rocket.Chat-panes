import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { Text } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type FieldHintProps = CommonAttributes & {
	children?: ReactNode;
};

const font = fontTokens.light;

function FieldHint({ children, testID }: FieldHintProps) {
	return (
		<Text
			testID={testID}
			style={{
				color: font.secondaryInfo,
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

export default FieldHint;
