import type { Keys as IconName } from '@rocket.chat/icons';
import { styled, Text, View } from '@tamagui/core';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { prependClassName } from '../../helpers/prependClassName';
import { renderTarget } from '../../helpers/renderTarget';
import { Icon } from '../Icon';
import { PressTarget } from '../PressTarget';

type BubbleButtonProps = {
	onClick: () => void;
	label?: ReactNode;
	secondary?: boolean;
	icon?: IconName;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'>;

const BubbleButtonFrame = styled(View, {
	render: 'button',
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
	borderWidth: 0,
	cursor: 'pointer',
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

export const BubbleButton = (props: BubbleButtonProps) => {
	const { secondary, label, onClick, icon, className } = props;

	return (
		<PressTarget press={{ onPress: onClick }}>
			<BubbleButtonFrame
				tone={secondary ? 'secondary' : 'primary'}
				className={prependClassName(
					className,
					`rcx-box rcx-box--full rcx-bubble__button ${secondary ? 'rcx-bubble__button--secondary' : 'rcx-bubble__button--primary'}`,
				)}
				render={renderTarget('button', props, { onClick, type: 'button' })}
			>
				{icon && <Icon name={icon} size='x16' />}
				{label && <LabelFrame render={renderTarget('span', {})}>{label}</LabelFrame>}
			</BubbleButtonFrame>
		</PressTarget>
	);
};
