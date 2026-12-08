import surfaceTokens from '@rocket.chat/fuselage-tokens/dist/surface.json';
import { View } from 'react-native';

import type { FramedIconContract } from './FramedIcon.contract';
import { framedIconKinds } from './FramedIcon.contract';
import type { IconColor } from '../Icon/Icon.contract';
import type { CommonAttributes } from '../../types/Attributes.contract';
import Icon from '../Icon/Icon.native';

export type FramedIconProps = CommonAttributes & FramedIconContract;

const surface = surfaceTokens.light;

const toneToIconColor: Record<string, IconColor> = {
	neutral: 'secondary-info',
	info: 'status-font-on-info',
	success: 'status-font-on-success',
	warning: 'status-font-on-warning',
	danger: 'status-font-on-danger',
};

const sizeToPixels = (size: FramedIconContract['size']): number => {
	if (size === undefined) return 20;
	if (typeof size === 'number') return size;
	return parseInt(size.slice(1), 10) || 20;
};

function FramedIcon(props: FramedIconProps) {
	const { icon, size = 20, testID } = props;
	const given = framedIconKinds.filter((kind) => props[kind]);
	const tone = given.at(-1) ?? 'neutral';
	const pixels = sizeToPixels(size);
	const iconColor = toneToIconColor[tone] ?? toneToIconColor.neutral;

	return (
		<View
			testID={testID}
			style={{
				padding: 4,
				borderRadius: 4,
				backgroundColor: surface.tint,
				alignSelf: 'flex-start',
			}}
		>
			<Icon name={icon} size={pixels} color={iconColor} />
		</View>
	);
}

export default FramedIcon;
