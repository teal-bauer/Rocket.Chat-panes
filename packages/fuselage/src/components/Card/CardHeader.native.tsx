import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type CardHeaderProps = CommonAttributes & {
	children?: ReactNode;
};

function CardHeader({ children, testID }: CardHeaderProps) {
	return (
		<View testID={testID} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
			{children}
		</View>
	);
}

export default CardHeader;
