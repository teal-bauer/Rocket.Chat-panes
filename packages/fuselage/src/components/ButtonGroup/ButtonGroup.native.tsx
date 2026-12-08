import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { ButtonGroupContract } from './ButtonGroup.contract';
import type { CommonAttributes } from '../../types/Attributes.contract';

export type ButtonGroupProps = CommonAttributes & ButtonGroupContract;

const gapSizes = { small: 4, medium: 8, large: 16 } as const;

function ButtonGroup({
	children,
	align = 'start',
	stretch,
	vertical,
	wrap,
	small,
	large,
	testID,
}: ButtonGroupProps) {
	const gap = large ? gapSizes.large : small ? gapSizes.small : gapSizes.medium;
	const justifyMap = { start: 'flex-start', center: 'center', end: 'flex-end' } as const;

	return (
		<View
			testID={testID}
			accessibilityRole='none'
			style={{
				flexDirection: vertical ? 'column' : 'row',
				flexWrap: wrap ? 'wrap' : 'nowrap',
				justifyContent: justifyMap[align] ?? 'flex-start',
				alignItems: stretch ? 'stretch' : 'center',
				gap,
				...(stretch ? { flexGrow: 1 } : {}),
			}}
		>
			{children}
		</View>
	);
}

export default ButtonGroup;
