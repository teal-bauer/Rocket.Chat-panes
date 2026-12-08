import { styled, View } from '@tamagui/core';
import type { AllHTMLAttributes, ReactNode } from 'react';

import { prependClassName } from '../../helpers/prependClassName';
import { renderTarget } from '../../helpers/renderTarget';

export type CardHeaderProps = {
	children: ReactNode;
} & AllHTMLAttributes<HTMLElement>;

const CardHeaderFrame = styled(View, {
	render: 'div',
	flexDirection: 'row',
	alignItems: 'center',
	gap: '$space.x8',
});

const CardHeader = (props: CardHeaderProps) => (
	<CardHeaderFrame
		className={prependClassName(props.className, 'rcx-card__header')}
		render={renderTarget('div', props as unknown as Record<string, unknown>)}
	>
		{props.children}
	</CardHeaderFrame>
);

export default CardHeader;
