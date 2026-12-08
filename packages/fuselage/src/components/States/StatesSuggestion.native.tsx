import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type StatesSuggestionProps = CommonAttributes & {
	children?: ReactNode;
};

function StatesSuggestion({ children, testID }: StatesSuggestionProps) {
	return (
		<View
			testID={testID}
			style={{
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				width: '100%',
				maxWidth: 462,
				marginBottom: 24,
			}}
		>
			{children}
		</View>
	);
}

export default StatesSuggestion;
