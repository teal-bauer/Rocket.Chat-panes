import statusTokens from '@rocket.chat/fuselage-tokens/dist/status.json';
import surfaceTokens from '@rocket.chat/fuselage-tokens/dist/surface.json';
import { View } from 'react-native';

import type { ProgressBarContract } from './ProgressBar.contract';
import type { CommonAttributes } from '../../types/Attributes.contract';

export type ProgressBarProps = CommonAttributes & ProgressBarContract;

const status = statusTokens.light;
const surface = surfaceTokens.light;

const fillColors: Record<string, string> = {
	info: status['font-on-info'],
	success: status['font-on-success'],
	warning: status['font-on-warning'],
	danger: status['font-on-danger'],
};

const lightFillColors: Record<string, string> = {
	info: status.info,
	success: status.success,
	warning: status.warning,
	danger: status.danger,
};

const getWidth = (percentage: number): number => Math.min(Math.max(0, percentage), 100);

function ProgressBar({ percentage, variant = 'info', error, light = false, testID }: ProgressBarProps) {
	const tone = error ? 'danger' : variant;
	const colors = light ? lightFillColors : fillColors;
	const fillColor = colors[tone] ?? colors.info;

	return (
		<View
			testID={testID}
			accessibilityRole='progressbar'
			accessibilityValue={{ min: 0, max: 100, now: percentage }}
			style={{
				height: 8,
				borderRadius: 9999,
				overflow: 'hidden',
				width: '100%',
				backgroundColor: surface.neutral,
			}}
		>
			<View
				style={{
					height: 8,
					borderRadius: 9999,
					width: `${getWidth(percentage)}%`,
					backgroundColor: fillColor,
				}}
			/>
		</View>
	);
}

export default ProgressBar;
