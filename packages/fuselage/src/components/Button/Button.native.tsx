import type { ButtonContract } from './Button.contract';
import { ButtonContent, ButtonFrame } from './Button.frames';
import { Icon } from '../Icon';
import { PressTarget } from '../PressTarget';

export { ButtonFrame, ButtonContent } from './Button.frames';

export type ButtonProps = ButtonContract & {
	onClick?: () => void;
	className?: string;
};

const fontScaleOf = (size: ButtonProps['size']) => {
	if (size === 'large') return 'large';
	if (size === 'small' || size === 'medium') return 'small';
	return undefined;
};

const boxOf = (size: ButtonProps['size'], compact: boolean, square: boolean) => {
	if (square) return size && size !== 'large' ? (`${size}-square` as const) : 'square';
	if (size === 'small' || size === 'medium' || size === 'large') return compact ? (`${size}-compact` as const) : size;
	return compact ? 'compact' : undefined;
};

function Button({
	variant = 'secondary',
	size,
	square,
	compact,
	loading,
	disabled,
	icon,
	children,
	onPress,
	onClick,
}: ButtonProps) {
	const unavailable = disabled || loading;
	const paint = unavailable ? (`${variant}-disabled` as const) : variant;
	const fontScale = fontScaleOf(size);
	const box = boxOf(size, Boolean(compact), Boolean(square));

	return (
		<PressTarget press={{ onPress: onPress ?? onClick, disabled: unavailable }}>
			<ButtonFrame fontScale={fontScale} box={box} square={square} paint={paint}>
				<ButtonContent paint={paint}>
					{icon && !loading && <Icon size='x16' name={icon} />}
					{loading && <Icon size='x16' name='loading' />}
					{children}
				</ButtonContent>
			</ButtonFrame>
		</PressTarget>
	);
}

export default Button;
