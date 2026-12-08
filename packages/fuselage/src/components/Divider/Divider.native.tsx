import strokeTokens from '@rocket.chat/fuselage-tokens/dist/stroke.json';
import fontTokens from '@rocket.chat/fuselage-tokens/dist/font.json';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import type { DividerContract } from './Divider.contract';
import type { CommonAttributes } from '../../types/Attributes.contract';

export type DividerProps = CommonAttributes & DividerContract;

const stroke = strokeTokens.light;
const font = fontTokens.light;

const colorMap = {
	default: stroke.extraLight,
	danger: stroke.error,
	light: stroke.light,
	medium: stroke.medium,
} as const;

function Divider({ variation, children, vertical, flush, small, stretch, testID }: DividerProps) {
	const color = colorMap[variation ?? 'default'];

	if (children) {
		return (
			<View style={{ flexDirection: 'row', alignItems: 'center' }} testID={testID}>
				<View style={{ flex: 1, height: 1, backgroundColor: color }} />
				<DividerLabel>{children}</DividerLabel>
				<View style={{ flex: 1, height: 1, backgroundColor: color }} />
			</View>
		);
	}

	if (vertical) {
		const margin = flush ? 0 : small ? 4 : 8;
		return (
			<View
				testID={testID}
				style={{
					width: 1,
					backgroundColor: color,
					marginHorizontal: margin,
					...(stretch ? { alignSelf: 'stretch' } : { height: 20 }),
				}}
			/>
		);
	}

	return <View testID={testID} style={{ height: 1, backgroundColor: color, marginVertical: flush ? 0 : 8 }} />;
}

function DividerLabel({ children }: { children: ReactNode }) {
	return (
		<Text style={{ paddingHorizontal: 8, fontSize: 12, lineHeight: 16, fontWeight: '700', color: font.default }}>
			{children}
		</Text>
	);
}

export default Divider;
