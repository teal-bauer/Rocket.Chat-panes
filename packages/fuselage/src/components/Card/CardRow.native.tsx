import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type CardRowProps = CommonAttributes & {
	children?: ReactNode;
};

function CardRow({ children, testID }: CardRowProps) {
	return (
		<View testID={testID} style={{ flexDirection: 'row', flexGrow: 1, flexShrink: 1, alignItems: 'center', gap: 8 }}>
			{children}
		</View>
	);
}

export default CardRow;
