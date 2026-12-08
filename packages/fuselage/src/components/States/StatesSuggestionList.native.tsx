import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type StatesSuggestionListProps = CommonAttributes & {
	children?: ReactNode;
};

function StatesSuggestionList({ children, testID }: StatesSuggestionListProps) {
	return (
		<View
			testID={testID}
			style={{
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				width: '100%',
				maxWidth: 462,
			}}
		>
			{children}
		</View>
	);
}

export default StatesSuggestionList;
