import borderTokens from '@rocket.chat/fuselage-tokens/dist/border.json';
import statusTokens from '@rocket.chat/fuselage-tokens/dist/status.json';
import surfaceTokens from '@rocket.chat/fuselage-tokens/dist/surface.json';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import type { ItemProps as WebItemProps } from './Item';
import { ItemContext } from './ItemContext';
import { holdsLines } from './holdsLines';
import { mapPressHandlers } from '../../helpers/mapPressHandlers';

export type { ItemAttributes } from './types';
export { holdsLines };

/** React Native has no click event, so `onClick` is called without one. */
export type ItemProps = Omit<WebItemProps, 'onClick' | 'onPointerDown' | 'onPointerUp'> & {
	onClick?: () => void;
	onPointerDown?: () => void;
	onPointerUp?: () => void;
	testID?: string;
};

const surface = surfaceTokens.light;
const status = statusTokens.light;

// The pointer-coarse paddings of the web frame, which is what a touch screen gets
const inlineInsets = { none: 4, sm: 8, md: 12, lg: 24 } as const;
const blockInsets = { none: 8, sm: 12, md: 16, lg: 20 } as const;

const skipRegistration = () => () => undefined;

const paintOf = ({ editing, disabled, selected, focused, pressed }: Pick<ItemProps, 'editing' | 'disabled' | 'selected' | 'focused'> & { pressed: boolean }) => {
	if (editing) return status['warning-2'];
	if (disabled) return 'transparent';
	if (selected) return surface.selected;
	if (focused || pressed) return surface.hover;
	return 'transparent';
};

/**
 * A list row composed from slots. On React Native a row with a press handler is a `Pressable` that dims and tints while
 * held; it takes no Tamagui `group`, which would capture the touches its slots need.
 */
const Item = (props: ItemProps) => {
	const {
		inset = 'none',
		insetBlock = 'none',
		align = 'center',
		selected,
		highlighted,
		focused,
		disabled,
		editing,
		multiline,
		wrap,
		grabbable,
		dragging,
		children,
	} = props;
	const [wideReports, setWideReports] = useState(0);

	const handlers = disabled ? {} : mapPressHandlers(props);
	const pressable = Object.keys(handlers).length > 0;

	const heldLines = multiline ?? holdsLines(children);
	const wide = heldLines || wideReports > 0;

	const reportLines = useCallback((lines: boolean) => {
		if (!lines) {
			return undefined;
		}
		setWideReports((count) => count + 1);
		return () => setWideReports((count) => count - 1);
	}, []);

	const contextValue = useMemo(
		() => ({
			descriptionIds: [],
			registerDescription: skipRegistration,
			registerTitle: skipRegistration,
			highlighted: !!highlighted,
			grabbable: !!grabbable,
			dragging: !!dragging,
			wide,
			reportLines: multiline === undefined && !heldLines ? reportLines : undefined,
		}),
		[highlighted, grabbable, dragging, wide, multiline, heldLines, reportLines],
	);

	let opacity = 1;
	if (disabled) {
		opacity = 0.5;
	} else if (dragging) {
		opacity = 0.4;
	}

	const frame = {
		flexDirection: 'row',
		alignItems: align === 'start' ? 'flex-start' : 'center',
		flexWrap: wrap ? 'wrap' : 'nowrap',
		flexShrink: 1,
		minWidth: 0,
		gap: wide ? 8 : 4,
		paddingHorizontal: inlineInsets[inset],
		paddingVertical: blockInsets[insetBlock],
		borderRadius: borderTokens.radius.small,
		opacity,
	} as const;

	return (
		<ItemContext.Provider value={contextValue}>
			{pressable ? (
				<Pressable
					{...handlers}
					accessibilityRole='button'
					accessibilityLabel={props['aria-label']}
					accessibilityState={{ selected: !!selected }}
					testID={props.testID}
					style={({ pressed }) => [
						frame,
						{ backgroundColor: paintOf({ editing, disabled, selected, focused, pressed }), opacity: pressed ? 0.7 : frame.opacity },
					]}
				>
					{children}
				</Pressable>
			) : (
				<View
					pointerEvents='box-none'
					accessibilityLabel={props['aria-label']}
					testID={props.testID}
					style={[frame, { backgroundColor: paintOf({ editing, disabled, selected, focused, pressed: false }) }]}
				>
					{children}
				</View>
			)}
		</ItemContext.Provider>
	);
};

export default Item;
