import { styled, View } from '@tamagui/core';
import type { AllHTMLAttributes, ReactNode } from 'react';

import { prependClassName } from '../../helpers/prependClassName';
import { renderTarget } from '../../helpers/renderTarget';

export type CardColProps = {
	children: ReactNode;
} & AllHTMLAttributes<HTMLElement>;

const CardColFrame = styled(View, {
	render: 'div',
	flexDirection: 'column',
	gap: '$space.x8',
});

const CardCol = (props: CardColProps) => (
	<CardColFrame
		className={prependClassName(props.className, 'rcx-card__col')}
		render={renderTarget('div', props as unknown as Record<string, unknown>)}
	>
		{props.children}
	</CardColFrame>
);

export default CardCol;
