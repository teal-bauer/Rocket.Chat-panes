import { styled, Text } from '@tamagui/core';
import type { ReactNode } from 'react';

import { prependClassName } from '../../helpers/prependClassName';
import { renderTarget } from '../../helpers/renderTarget';
import type { ElementProps } from '../../types/ElementProps';

export type CardBodyProps = {
	flexDirection?: 'row' | 'column';
	height?: 'full';
	children: ReactNode;
} & ElementProps<HTMLDivElement>;

const CardBodyFrame = styled(Text, {
	render: 'div',
	display: 'flex',
	flexGrow: 1,
	gap: '$space.x8',

	variants: {
		direction: {
			row: { flexDirection: 'row' },
			column: { flexDirection: 'column' },
		},
		fullHeight: {
			true: { height: '100%' },
		},
	} as const,
});

const CardBody = (props: CardBodyProps) => {
	const { children, flexDirection, height, className } = props;

	return (
		<CardBodyFrame
			direction={flexDirection}
			fullHeight={height === 'full'}
			className={prependClassName(className, 'rcx-card__body')}
			render={renderTarget('div', props as unknown as Record<string, unknown>)}
		>
			{children}
		</CardBodyFrame>
	);
};

export default CardBody;
