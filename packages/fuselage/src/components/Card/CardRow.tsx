import { styled, View } from '@tamagui/core';
import type { AllHTMLAttributes, ReactNode } from 'react';

import { prependClassName } from '../../helpers/prependClassName';
import { renderTarget } from '../../helpers/renderTarget';

export type CardRowProps = {
	children: ReactNode;
} & AllHTMLAttributes<HTMLElement>;

const CardRowFrame = styled(View, {
	render: 'div',
	flexDirection: 'row',
	flexGrow: 1,
	flexShrink: 1,
	alignItems: 'center',
	gap: '$space.x8',
});

const CardRow = (props: CardRowProps) => (
	<CardRowFrame
		className={prependClassName(props.className, 'rcx-card__row')}
		render={renderTarget('div', props as unknown as Record<string, unknown>)}
	>
		{props.children}
	</CardRowFrame>
);

export default CardRow;
