import { styled, View } from '@tamagui/core';
import type { ReactNode } from 'react';

import { prependClassName } from '../../helpers/prependClassName';
import { renderTarget } from '../../helpers/renderTarget';

export type CardControlsProps = {
	children?: ReactNode;
	className?: string;
};

const CardControlsFrame = styled(View, {
	render: 'div',
	flexDirection: 'row',
	alignItems: 'center',
	gap: '$space.x8',
});

const CardControls = (props: CardControlsProps) => (
	<CardControlsFrame className={prependClassName(props.className, 'rcx-card__controls')} render={renderTarget('div', props)}>
		{props.children}
	</CardControlsFrame>
);

export default CardControls;
