import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { useContext } from 'react';

import { AvatarStackContext } from './AvatarStackContext';
import type { CommonAttributes } from '../../types/Attributes.contract';

export type AvatarSize = 'x16' | 'x18' | 'x20' | 'x24' | 'x28' | 'x32' | 'x36' | 'x40' | 'x48' | 'x124' | 'x200' | 'x332';
export type AvatarContainerProps = CommonAttributes & {
	size?: AvatarSize;
	children?: ReactNode;
	onPress?: () => void;
};

const sizeMap: Record<string, number> = {
	x16: 16, x18: 18, x20: 20, x24: 24, x28: 28,
	x32: 32, x36: 36, x40: 40, x48: 48,
	x124: 124, x200: 200, x332: 332,
};

function AvatarContainer({ size = 'x36', children, onPress, testID }: AvatarContainerProps) {
	const stacked = useContext(AvatarStackContext);
	const pixels = sizeMap[size] ?? 36;

	const style = {
		width: pixels,
		height: pixels,
		...(stacked ? { marginHorizontal: -2 } : {}),
	};

	if (onPress) {
		return (
			<Pressable testID={testID} onPress={onPress} style={style}>
				{children}
			</Pressable>
		);
	}

	return (
		<View testID={testID} style={style}>
			{children}
		</View>
	);
}

export default AvatarContainer;
