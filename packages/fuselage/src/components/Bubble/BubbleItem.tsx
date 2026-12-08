import type { Keys as IconName } from '@rocket.chat/icons';
import { styled, Text, View } from '@tamagui/core';
import type { HTMLAttributes, ReactNode } from 'react';

import { prependClassName } from '../../helpers/prependClassName';
import { renderTarget } from '../../helpers/renderTarget';
import { Icon } from '../Icon';

type BubbleItemProps = {
	label?: ReactNode;
	secondary?: boolean;
	icon?: IconName;
} & HTMLAttributes<HTMLSpanElement>;

const BubbleItemFrame = styled(View, {
	render: 'span',
	display: 'flex',
	flexDirection: 'row',
	justifyContent: 'center',
	alignItems: 'center',
	height: '$size.x28',
	paddingInline: '$space.x8',
	borderRadius: '$radius.extra-large',
	gap: '$space.x4',
	fontSize: '0.75rem',
	lineHeight: '1rem',
	fontWeight: '700',
	letterSpacing: 0,
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	whiteSpace: 'nowrap',
	variants: {
		tone: {
			primary: {
				color: '$rcx-button-font-on-primary',
				backgroundColor: '$rcx-button-background-primary-default',
			},
			secondary: {
				color: '$rcx-button-font-on-secondary',
				backgroundColor: '$rcx-button-background-secondary-default',
			},
		},
	},
});

const LabelFrame = styled(Text, {
	render: 'span',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	whiteSpace: 'nowrap',
});

export const BubbleItem = (props: BubbleItemProps) => {
	const { secondary, label, icon, className } = props;

	return (
		<BubbleItemFrame
			tone={secondary ? 'secondary' : 'primary'}
			className={prependClassName(
				className,
				`rcx-bubble__item ${secondary ? 'rcx-bubble__item--secondary' : 'rcx-bubble__item--primary'}`,
			)}
			render={renderTarget('span', props as unknown as Record<string, unknown>)}
		>
			{icon && <Icon name={icon} size='x16' />}
			{label && <LabelFrame render={renderTarget('span', {})}>{label}</LabelFrame>}
		</BubbleItemFrame>
	);
};
