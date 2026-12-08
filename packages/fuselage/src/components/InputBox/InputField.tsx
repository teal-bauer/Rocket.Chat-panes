import { InputFrame, toneOf, paintFamilyOf, visibilityOf, paintStateOf } from './InputField.frames';
import type { inputBoxes } from './InputField.frames';
import type { InputValidity } from './useInputValidity';
import { pickWebAttributes } from '../../helpers/pickWebAttributes';
import type { WebFieldAttributes, WebFieldElement, WebInputRef, WebSelectRef, WebTextAreaRef } from '../../types/WebBoundProps';
import { useFrameBoxTransform } from '../Box/useFrameBoxTransform';

export type FieldElement = WebFieldElement;

export type FieldProps<T extends FieldElement> = WebFieldAttributes<T> & {
	is?: 'input' | 'textarea' | 'select';
	htmlSize?: number;
	invisible?: boolean;
};

export type InputFieldProps<T extends FieldElement> = FieldProps<T> & {
	validity: InputValidity;
	box: keyof typeof inputBoxes;
	control?: 'textarea' | 'select' | 'select-multiple' | 'filter';
	placeholderVisible?: boolean;
	/** Gives way to a value shown in its place. */
	collapsed?: boolean;
	/** Puts the field after the items beside it. */
	last?: boolean;
	/** The `rcx-input-box--*` modifiers the field keeps for the stylesheets that still select it by them. */
	modifiers?: string[];
};

/** The field of an input box, styled for the box it sits in and for the validity its element reports. */
function InputField<T extends FieldElement>({
	ref,
	is = 'input',
	htmlSize,
	invisible,
	className,
	validity,
	box,
	control,
	placeholderVisible,
	collapsed,
	last,
	modifiers = [],
	...props
}: InputFieldProps<T>) {
	// Each element takes the handlers of a field of any kind
	const attributes = props as WebFieldAttributes<FieldElement>;
	// What a wrapper above the field, like `Margins`, hands the Box it used to be lands on the field
	const transformed = useFrameBoxTransform({
		className: [
			'rcx-box rcx-box--animated rcx-box--full rcx-input-box',
			...modifiers.toSorted().map((modifier) => `rcx-input-box--${modifier}`),
			className,
		]
			.filter(Boolean)
			.join(' '),
		onScroll: attributes.onScroll,
	});

	const paint = `${paintFamilyOf(box)}|${paintStateOf(validity)}` as const;
	const tone = toneOf(validity.disabled, placeholderVisible);
	const visibility = visibilityOf(invisible, collapsed);

	if (is === 'textarea') {
		return (
			<InputFrame
				className={transformed.className}
				box={box}
				paint={paint}
				tone={tone}
				control={control}
				invisible={visibility}
				last={last || undefined}
				render={
					<textarea
						{...pickWebAttributes({ ...attributes, size: htmlSize })}
						ref={ref as WebTextAreaRef}
						cols={1}
						onScroll={transformed.onScroll}
					/>
				}
			/>
		);
	}

	if (is === 'select') {
		return (
			<InputFrame
				className={transformed.className}
				box={box}
				paint={paint}
				tone={tone}
				control={control}
				invisible={visibility}
				last={last || undefined}
				render={<select {...pickWebAttributes(attributes)} ref={ref as WebSelectRef} size={htmlSize} onScroll={transformed.onScroll} />}
			>
				{attributes.children}
			</InputFrame>
		);
	}

	return (
		<InputFrame
			className={transformed.className}
			box={box}
			paint={paint}
			tone={tone}
			control={control}
			invisible={visibility}
			last={last || undefined}
			render={<input {...pickWebAttributes(attributes)} ref={ref as WebInputRef} size={htmlSize} onScroll={transformed.onScroll} />}
		/>
	);
}

export default InputField;
