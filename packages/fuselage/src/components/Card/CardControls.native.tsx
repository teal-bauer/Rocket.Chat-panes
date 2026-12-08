import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type CardControlsProps = CommonAttributes & {
	children?: ReactNode;
};

function CardControls({ children, testID }: CardControlsProps) {
	return (
		<View testID={testID} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
			{children}
		</View>
	);
}

export default CardControls;
