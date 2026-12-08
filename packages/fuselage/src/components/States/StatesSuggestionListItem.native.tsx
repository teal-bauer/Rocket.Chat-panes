import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type StatesSuggestionListItemProps = CommonAttributes & {
	children?: ReactNode;
};

const font = fontTokens.light;

function StatesSuggestionListItem({ children, testID }: StatesSuggestionListItemProps) {
	return (
		<View testID={testID} style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
			<Text style={{ color: font.secondaryInfo, marginEnd: 4 }}>{'•'}</Text>
			<Text
				style={{
					color: font.secondaryInfo,
					fontSize: 14,
					lineHeight: 20,
					fontWeight: '500',
					flex: 1,
				}}
			>
				{children}
			</Text>
		</View>
	);
}

export default StatesSuggestionListItem;
