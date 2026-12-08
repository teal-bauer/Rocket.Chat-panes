import { useContext } from 'react';

import type { ButtonContract } from './Button.contract';
import { ButtonContent, ButtonFrame } from './Button.frames';
import { SegmentContext } from './SegmentContext';
import { ariaAndDataAttributes } from '../../helpers/ariaAndDataAttributes';
import { pickWebInteractionHandlers } from '../../helpers/pickWebInteractionHandlers';
import { pickWebPressHandlers } from '../../helpers/pickWebPressHandlers';
import { prependClassName } from '../../helpers/prependClassName';
import type { WebButtonOrLinkProps, WebButtonRef, WebDropTargetProps, WebLinkRef } from '../../types/WebAttributes';
import { BoxTransforms } from '../Box/BoxTransforms';
import { Icon } from '../Icon';
import { PressTarget } from '../PressTarget';

export { ButtonFrame, ButtonContent } from './Button.frames';

export type ButtonProps = WebButtonOrLinkProps<ButtonContract> & WebDropTargetProps;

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

/**
 * Indicates an actionable user action.
 */
function Button(props: ButtonProps) {
	const { variant, size, square, compact, loading, disabled, icon, children, className } = props;
	const unavailable = disabled || loading;
	const segment = useContext(SegmentContext);

	const classes = prependClassName(
		className,
		[
			'rcx-box rcx-box--full rcx-button',
			variant && `rcx-button--${variant}`,
			size && size !== 'mini' && size !== 'tiny' && `rcx-button--${size}`,
			square && 'rcx-button--square',
			compact && 'rcx-button--compact',
			square && size && `rcx-button--${size}-square`,
			loading && 'rcx-button--loading',
		]
			.filter(Boolean)
			.join(' '),
	);

	const fontScale = fontScaleOf(size);
	const box = boxOf(size, Boolean(compact), Boolean(square));

	const paint = props.is === 'a' || !unavailable ? (variant ?? 'secondary') : (`${variant ?? 'secondary'}-disabled` as const);

	const content = (
		<BoxTransforms.Provider value={null}>
			<ButtonContent paint={paint} className='rcx-button--content'>
				{icon && !loading && <Icon className='rcx-button__icon' size='x16' name={icon} />}
				{loading && <Icon className='rcx-button__icon' size='x16' name='loading' />}
				{children}
			</ButtonContent>
		</BoxTransforms.Provider>
	);

	if (props.is === 'a') {
		return (
			<PressTarget press={props}>
				<ButtonFrame
					fontScale={fontScale}
					box={box}
					square={square}
					segment={segment?.position}
					segmented={Boolean(segment)}
					paint={paint}
					className={classes}
					render={
						<a
							{...ariaAndDataAttributes(props)}
							{...pickWebInteractionHandlers(props)}
							{...pickWebPressHandlers(props)}
							onDragOver={props.onDragOver}
							onDrop={props.onDrop}
							href={props.href}
							target={props.target ?? (props.external ? '_blank' : undefined)}
							rel={props.rel ?? (props.external ? 'noopener noreferrer' : undefined)}
							download={props.download}
							ref={props.ref as WebLinkRef}
							id={props.id}
							title={props.title}
							role={props.role}
							tabIndex={props.tabIndex}
						/>
					}
				>
					{content}
				</ButtonFrame>
			</PressTarget>
		);
	}

	return (
		<PressTarget press={{ ...props, disabled: unavailable }}>
			<ButtonFrame
				fontScale={fontScale}
				box={box}
				square={square}
				segment={segment?.position}
				segmented={Boolean(segment)}
				paint={paint}
				className={classes}
				render={
					<button
						{...ariaAndDataAttributes(props)}
						{...pickWebInteractionHandlers(props)}
						{...pickWebPressHandlers(props)}
						onDragOver={props.onDragOver}
						onDrop={props.onDrop}
						type={props.type ?? 'button'}
						form={props.form}
						name={props.name}
						value={props.value}
						// oxlint-disable-next-line jsx-a11y/no-autofocus -- the consumer's to set
						autoFocus={props.autoFocus}
						disabled={unavailable}
						ref={props.ref as WebButtonRef}
						id={props.id}
						title={props.title}
						role={props.role}
						tabIndex={props.tabIndex}
					/>
				}
			>
				{content}
			</ButtonFrame>
		</PressTarget>
	);
}

export default Button;
