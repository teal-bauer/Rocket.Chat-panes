import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type LabelBaseProps = CommonAttributes & {
	children?: ReactNode;
	disabled?: boolean;
	required?: boolean;
	field?: boolean;
};

const font = fontTokens.light;

function LabelBase({ children, disabled, required, field, testID }: LabelBaseProps) {
	return (
		<View
			testID={testID}
			style={{
				flexDirection: 'row',
				...(field ? { alignSelf: 'flex-start', marginVertical: 2, marginEnd: 8 } : {}),
			}}
		>
			<Text
				style={{
					color: disabled ? font.secondaryInfo : font.default,
					fontSize: 14,
					lineHeight: 20,
					fontWeight: '500',
				}}
			>
				{children}
			</Text>
			{required && (
				<Text aria-hidden style={{ color: font.danger, marginStart: 4 }}>
					*
				</Text>
			)}
		</View>
	);
}

export default LabelBase;
