import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { CommonAttributes } from '../../types/Attributes.contract';

export type CardBodyProps = CommonAttributes & {
	flexDirection?: 'row' | 'column';
	children?: ReactNode;
};

function CardBody({ children, flexDirection, testID }: CardBodyProps) {
	return (
		<View testID={testID} style={{ flexGrow: 1, flexDirection, gap: 8 }}>
			{children}
		</View>
	);
}

export default CardBody;
