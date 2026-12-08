import { styled, View } from '@tamagui/core';
import type { HTMLAttributes } from 'react';

import { prependClassName } from '../../helpers/prependClassName';
import { renderTarget } from '../../helpers/renderTarget';

export type CardControlsProps = HTMLAttributes<HTMLDivElement>;

const CardControlsFrame = styled(View, {
	render: 'div',
	flexDirection: 'row',
	alignItems: 'center',
	gap: '$space.x8',
});

const CardControls = (props: CardControlsProps) => (
	<CardControlsFrame
		className={prependClassName(props.className, 'rcx-card__controls')}
		render={renderTarget('div', props as unknown as Record<string, unknown>)}
	>
		{props.children}
	</CardControlsFrame>
);

export default CardControls;
