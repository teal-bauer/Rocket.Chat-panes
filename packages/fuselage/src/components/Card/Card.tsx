import { styled, View } from '@tamagui/core';
import type { AllHTMLAttributes } from 'react';

import { cx, cxx } from '../../helpers/composeClassNames';
import { renderTarget } from '../../helpers/renderTarget';

export type CardProps = {
	horizontal?: boolean;
	hero?: boolean;
	clickable?: boolean;
} & Omit<AllHTMLAttributes<HTMLElement>, 'is'>;

const CardFrame = styled(View, {
	render: 'div',
	borderRadius: '$radius.medium',
	backgroundColor: '$rcx-surface-light',
	flexDirection: 'column',
	padding: '$space.x20',
	gap: '$space.x24',

	variants: {
		horizontal: {
			true: {
				flexDirection: 'row',
				flexWrap: 'wrap',
				alignItems: 'center',
				padding: '$space.x12',
				gap: '$space.x16',
			},
		},
		hero: {
			true: {
				padding: '$space.x28',
			},
		},
		clickable: {
			true: {
				cursor: 'pointer',
			},
		},
	} as const,
});

const Card = (props: CardProps) => {
	const { horizontal, hero, clickable, children, className } = props;

	return (
		<CardFrame
			horizontal={!!horizontal}
			hero={!!hero}
			clickable={!!clickable}
			className={cx(
				cxx('rcx-card')({
					horizontal: !!horizontal,
					vertical: !horizontal,
					hero: !!hero,
					clickable: !!clickable,
				}),
				className,
			)}
			render={renderTarget('div', props as unknown as Record<string, unknown>)}
		>
			{children}
		</CardFrame>
	);
};

export default Card;
