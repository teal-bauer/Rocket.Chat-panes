import surfaceTokens from '@rocket.chat/fuselage-tokens/dist/surface.json';
import type { ReactNode } from 'react';
import { Children, View } from 'react-native';

import { AvatarStackContext } from './AvatarStackContext';
import type { CommonAttributes } from '../../types/Attributes.contract';

export type AvatarStackProps = CommonAttributes & {
	children?: ReactNode;
};

const surface = surfaceTokens.light;

function AvatarStack({ children, testID }: AvatarStackProps) {
	const reversed = Children.toArray(children).reverse();

	return (
		<AvatarStackContext.Provider value>
			<View
				testID={testID}
				style={{
					flexDirection: 'row-reverse',
					justifyContent: 'center',
					backgroundColor: surface.light,
				}}
			>
				{reversed}
			</View>
		</AvatarStackContext.Provider>
	);
}

export default AvatarStack;
