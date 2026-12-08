/* oxlint-disable jsx-a11y/label-has-associated-control -- the consumer sets the control of the row */
import { useCallback, useMemo, useState } from 'react';

import type { ItemContract } from './Item.contract';
import { ItemContext } from './ItemContext';
import { ItemFrame, cursorOf, paintOf, ringOf, toneOf } from './Item.frames';
import { holdsLines } from './holdsLines';
import type { ItemAttributes } from './types';
import { useIdRegistry } from './useIdRegistry';
import { ariaAndDataAttributes } from '../../helpers/ariaAndDataAttributes';
import { pickWebInteractionHandlers } from '../../helpers/pickWebInteractionHandlers';
import { pickWebPressHandlers } from '../../helpers/pickWebPressHandlers';
import { pickWebRowHandlers } from '../../helpers/pickWebRowHandlers';
import type { WebAnchorRef, WebDivRef, WebLabelRef, WebLiRef } from '../../types/WebElementAttributes';
import { PressTarget } from '../PressTarget';

export type { ItemAttributes } from './types';

export type ItemProps = Omit<ItemContract, 'ref'> &
	ItemAttributes & {
		is?: 'div' | 'li' | 'a' | 'label';
	};

export { ItemFrame, paintOf, toneOf, cursorOf, ringOf } from './Item.frames';

const flags = [
	['hoverable', 'rcx-item--hoverable'],
	['clickable', 'rcx-item--clickable'],
	['interactive', 'rcx-item--interactive'],
	['multiline', 'rcx-item--multiline'],
	['selected', 'rcx-item--selected'],
	['highlighted', 'rcx-item--highlighted'],
	['focused', 'rcx-item--focused'],
	['focusManaged', 'rcx-item--focus-managed'],
	['focusVisible', 'rcx-item--focus-visible'],
	['disabled', 'rcx-item--disabled'],
	['editing', 'rcx-item--editing'],
	['danger', 'rcx-item--danger'],
	['grabbable', 'rcx-item--grabbable'],
	['dragging', 'rcx-item--dragging'],
] as const;

type RowClassStates = Pick<
	ItemProps,
	'inset' | 'insetBlock' | 'divided' | 'align' | 'dropIndicator' | 'dropTarget' | 'dropDisabled' | 'dropped'
> &
	Record<(typeof flags)[number][0], boolean | undefined>;

const rowClasses = (states: RowClassStates, className?: string) => {
	let classes = 'rcx-item';
	if (states.inset !== 'none') {
		classes += ` rcx-item--inset-${states.inset}`;
	}
	if (states.insetBlock !== 'none') {
		classes += ` rcx-item--inset-block-${states.insetBlock}`;
	}
	if (states.divided) {
		classes += ' rcx-item--divided';
	}
	if (states.align !== 'center') {
		classes += ` rcx-item--align-${states.align}`;
	}
	for (const [state, modifier] of flags) {
		if (states[state]) {
			classes += ` ${modifier}`;
		}
	}
	if (states.dropIndicator) {
		classes += ` rcx-item--drop-${states.dropIndicator}`;
	}
	if (states.dropTarget) {
		classes += ` rcx-item--drop-target-${states.dropTarget}`;
	}
	if (states.dropDisabled) {
		classes += ' rcx-item--drop-disabled';
	}
	if (states.dropped) {
		classes += ' rcx-item--dropped';
	}
	return className ? `${classes} ${className}` : classes;
};

const skipRegistration = () => () => undefined;

export { holdsLines };

const Item = (props: ItemProps) => {
	const {
		is = 'div',
		inset = 'none',
		insetBlock = 'none',
		divided,
		align = 'center',
		hoverable,
		selected,
		highlighted,
		focused,
		focusVisible,
		disabled,
		editing,
		variant,
		multiline,
		wrap,
		grabbable,
		dragging,
		dropIndicator,
		dropTarget,
		dropDisabled,
		dropped,
		children,
	} = props;
	const [descriptionIds, registerDescription] = useIdRegistry();
	const [titleIds, registerTitle] = useIdRegistry();

	const isMenuItem = !!props.role?.startsWith('menuitem');
	const [wideReports, setWideReports] = useState(0);
	const pressable = !!props.onPress || !!props.onClick;
	const interactive = !!props.interactive || pressable || is === 'a' || props.role === 'option' || isMenuItem;

	const heldLines = multiline ?? holdsLines(children);
	const wide = heldLines || wideReports > 0;

	const reportLines = useCallback((lines: boolean) => {
		if (!lines) {
			return undefined;
		}
		setWideReports((count) => count + 1);
		return () => setWideReports((count) => count - 1);
	}, []);

	const contextValue = useMemo(
		() => ({
			descriptionIds,
			registerDescription,
			registerTitle: isMenuItem ? registerTitle : skipRegistration,
			highlighted: !!highlighted,
			grabbable: !!grabbable,
			dragging: !!dragging,
			wide,
			reportLines: multiline === undefined && !heldLines ? reportLines : undefined,
		}),
		[
			descriptionIds,
			registerDescription,
			registerTitle,
			isMenuItem,
			highlighted,
			grabbable,
			dragging,
			wide,
			multiline,
			heldLines,
			reportLines,
		],
	);

	const ariaLabelledBy = isMenuItem ? (props['aria-labelledby'] ?? (titleIds.join(' ') || undefined)) : props['aria-labelledby'];

	const ariaDescribedBy = isMenuItem
		? [props['aria-describedby'], ...descriptionIds].filter(Boolean).join(' ') || undefined
		: props['aria-describedby'];

	const press = disabled ? {} : props;

	const classes = rowClasses(
		{
			inset,
			insetBlock,
			divided,
			align,
			hoverable,
			clickable: pressable,
			interactive: props.interactive,
			multiline,
			selected,
			highlighted,
			focused,
			focusManaged: focusVisible !== undefined,
			focusVisible,
			disabled,
			editing,
			danger: variant === 'danger',
			grabbable,
			dragging,
			dropIndicator,
			dropTarget,
			dropDisabled,
			dropped,
		},
		props.className,
	);

	const tone = toneOf({ editing, disabled, variant });
	const paint = paintOf({ editing, disabled, selected, focused, dropDisabled, dropTarget, reactsToPointer: !!hoverable || interactive });
	const cursor = cursorOf({ disabled, dropDisabled, grabbable, interactive });
	const ring = ringOf({ dropTarget, focusVisible });

	const renderRow = () => {
		if (is === 'li') {
			return (
				<ItemFrame
					inset={`${inset}-${insetBlock}`}
					gutter={wide ? 'wide' : 'narrow'}
					align={align}
					tone={tone}
					paint={paint}
					cursor={cursor}
					ring={ring}
					dragging={!!dragging}
					wrapping={!!wrap}
					pointerEvents={pressable ? undefined : 'box-none'}
					className={classes}
					render={
						<li
							{...ariaAndDataAttributes(props)}
							{...pickWebInteractionHandlers(props)}
							{...pickWebRowHandlers(props)}
							{...pickWebPressHandlers(press)}
							ref={props.ref as WebLiRef}
							id={props.id}
							title={props.title}
							role={props.role}
							tabIndex={props.tabIndex}
							value={props.value}
							aria-labelledby={ariaLabelledBy}
							aria-describedby={ariaDescribedBy}
						/>
					}
				>
					{children}
				</ItemFrame>
			);
		}

		if (is === 'a') {
			return (
				<ItemFrame
					inset={`${inset}-${insetBlock}`}
					gutter={wide ? 'wide' : 'narrow'}
					align={align}
					tone={tone}
					paint={paint}
					cursor={cursor}
					ring={ring}
					dragging={!!dragging}
					wrapping={!!wrap}
					pointerEvents={pressable ? undefined : 'box-none'}
					className={classes}
					render={
						<a
							{...ariaAndDataAttributes(props)}
							{...pickWebInteractionHandlers(props)}
							{...pickWebRowHandlers(props)}
							{...pickWebPressHandlers(press)}
							ref={props.ref as WebAnchorRef}
							id={props.id}
							title={props.title}
							role={props.role}
							tabIndex={props.tabIndex}
							href={props.href}
							target={props.target}
							rel={props.rel}
							download={props.download}
							aria-labelledby={ariaLabelledBy}
							aria-describedby={ariaDescribedBy}
						/>
					}
				>
					{children}
				</ItemFrame>
			);
		}

		if (is === 'label') {
			return (
				<ItemFrame
					inset={`${inset}-${insetBlock}`}
					gutter={wide ? 'wide' : 'narrow'}
					align={align}
					tone={tone}
					paint={paint}
					cursor={cursor}
					ring={ring}
					dragging={!!dragging}
					wrapping={!!wrap}
					pointerEvents={pressable ? undefined : 'box-none'}
					className={classes}
					render={
						<label
							{...ariaAndDataAttributes(props)}
							{...pickWebInteractionHandlers(props)}
							{...pickWebRowHandlers(props)}
							{...pickWebPressHandlers(press)}
							ref={props.ref as WebLabelRef}
							id={props.id}
							title={props.title}
							role={props.role}
							tabIndex={props.tabIndex}
							aria-labelledby={ariaLabelledBy}
							aria-describedby={ariaDescribedBy}
						/>
					}
				>
					{children}
				</ItemFrame>
			);
		}

		return (
			<ItemFrame
				inset={`${inset}-${insetBlock}`}
				gutter={wide ? 'wide' : 'narrow'}
				align={align}
				tone={tone}
				paint={paint}
				cursor={cursor}
				ring={ring}
				dragging={!!dragging}
				wrapping={!!wrap}
				pointerEvents={pressable ? undefined : 'box-none'}
				className={classes}
				render={
					<div
						{...ariaAndDataAttributes(props)}
						{...pickWebInteractionHandlers(props)}
						{...pickWebRowHandlers(props)}
						{...pickWebPressHandlers(press)}
						ref={props.ref as WebDivRef}
						id={props.id}
						title={props.title}
						role={props.role}
						tabIndex={props.tabIndex}
						aria-labelledby={ariaLabelledBy}
						aria-describedby={ariaDescribedBy}
					/>
				}
			>
				{children}
			</ItemFrame>
		);
	};

	return (
		<ItemContext.Provider value={contextValue}>
			<PressTarget press={disabled ? { disabled } : props}>{renderRow()}</PressTarget>
		</ItemContext.Provider>
	);
};

export default Item;
