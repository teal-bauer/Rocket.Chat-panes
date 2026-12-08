import surfaceTokens from '@rocket.chat/fuselage-tokens/dist/surface.json';
import { View } from 'react-native';

import type { IconColor } from '../Icon/Icon.contract';
import type { CommonAttributes } from '../../types/Attributes.contract';
import Icon from '../Icon/Icon.native';
import type { Keys as IconName } from '@rocket.chat/icons';

export type StatesIconProps = CommonAttributes & {
	name: IconName;
	size?: number | `x${number}`;
	color?: IconColor;
	variation?: 'danger' | 'success' | 'warning' | 'primary';
};

const surface = surfaceTokens.light;

const variations: Record<string, IconColor> = {
	danger: 'status-font-on-danger',
	success: 'status-font-on-success',
	warning: 'status-font-on-warning',
	primary: 'status-font-on-info',
};

function StatesIcon({ name, size = 32, color, variation, testID }: StatesIconProps) {
	const iconColor = color ?? (variation ? variations[variation] : 'secondary-info');
	const pixels = typeof size === 'number' ? size : parseInt(size.slice(1), 10) || 32;

	return (
		<View
			testID={testID}
			style={{
				padding: 16,
				marginBottom: 20,
				borderRadius: 9999,
				backgroundColor: surface.neutral,
				alignSelf: 'center',
			}}
		>
			<Icon name={name} size={pixels} color={iconColor} />
		</View>
	);
}

export default StatesIcon;
