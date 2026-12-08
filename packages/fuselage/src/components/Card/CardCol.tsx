import { styled, View } from '@tamagui/core';
import type { ReactNode } from 'react';

import { prependClassName } from '../../helpers/prependClassName';
import { renderTarget } from '../../helpers/renderTarget';

export type CardColProps = {
	children: ReactNode;
	className?: string;
};

const CardColFrame = styled(View, {
	render: 'div',
	flexDirection: 'column',
	gap: '$space.x8',
});

const CardCol = (props: CardColProps) => (
	<CardColFrame className={prependClassName(props.className, 'rcx-card__col')} render={renderTarget('div', props)}>
		{props.children}
	</CardColFrame>
);

export default CardCol;
