import type { ReactNode } from 'react';
import { View } from 'react-native';

import { FieldContext } from './Field';
import type { CommonAttributes } from '../../types/Attributes.contract';

export type FieldProps = CommonAttributes & {
	children?: ReactNode;
};

function Field({ children, testID }: FieldProps) {
	return (
		<FieldContext.Provider value={true}>
			<View testID={testID} style={{ flexDirection: 'column', width: '100%' }}>
				{children}
			</View>
		</FieldContext.Provider>
	);
}

export default Field;
export { FieldContext };
