import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type CardColProps = CommonAttributes & {
	children?: ReactNode;
};

function CardCol({ children, testID }: CardColProps) {
	return (
		<View testID={testID} style={{ flexDirection: 'column', gap: 8 }}>
			{children}
		</View>
	);
}

export default CardCol;
