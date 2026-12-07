import strokeTokens from '@rocket.chat/fuselage-tokens/dist/stroke.json';
import surfaceTokens from '@rocket.chat/fuselage-tokens/dist/surface.json';
import type { HTMLAttributes, ReactNode, RefAttributes } from 'react';
import { Pressable } from 'react-native';

export type MessageReactionProps = RefAttributes<HTMLDivElement> & {
	mine?: boolean;
	children?: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

const stroke = strokeTokens.light;
const surface = surfaceTokens.light;

function MessageReaction({ mine, children, className: _className, onClick }: MessageReactionProps) {
	return (
		<Pressable
			onPress={onClick as any}
			style={{
				flexDirection: 'row',
				alignItems: 'center',
				paddingHorizontal: 6,
				paddingVertical: 2,
				borderRadius: 12,
				borderWidth: 1,
				borderColor: mine ? stroke.dark : stroke.light,
				backgroundColor: mine ? surface.selected : surface.hover,
				gap: 4,
			}}
			accessibilityRole='button'
		>
			{children}
		</Pressable>
	);
}

export default MessageReaction;
