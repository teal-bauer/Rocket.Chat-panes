import type { CheckBoxContract } from './CheckBox.contract';
import { CheckBoxFakeFrame, CheckBoxInputFrame, CheckBoxLabelFrame } from './CheckBox.frames';
import { useIndeterminate } from './useIndeterminate';
import { ariaAndDataAttributes } from '../../helpers/ariaAndDataAttributes';
import type { WebInputProps } from '../../types/WebAttributes';

export type CheckBoxProps = WebInputProps<CheckBoxContract>;

function CheckBox(props: CheckBoxProps) {
	const { ref, indeterminate, onChange, className, labelChildren } = props;
	const input = useIndeterminate(indeterminate, ref, onChange);

	return (
		<CheckBoxLabelFrame className={['rcx-box rcx-box--full', 'rcx-check-box', className].filter(Boolean).join(' ')}>
			{labelChildren}
			<CheckBoxInputFrame
				className='rcx-box rcx-box--full rcx-check-box__input'
				render={
					<input
						{...ariaAndDataAttributes(props)}
						type='checkbox'
						ref={input.ref}
						onChange={input.onChange}
						id={props.id}
						title={props.title}
						name={props.name}
						value={props.value}
						checked={props.checked}
						defaultChecked={props.defaultChecked}
						disabled={props.disabled}
						readOnly={props.readOnly}
						required={props.required}
						// oxlint-disable-next-line jsx-a11y/no-autofocus -- the consumer's to set
						autoFocus={props.autoFocus}
						tabIndex={props.tabIndex}
						inert={props.inert}
						onBlur={props.onBlur}
						onFocus={props.onFocus}
						onClick={props.onClick}
						onKeyDown={props.onKeyDown}
					/>
				}
			/>
			<CheckBoxFakeFrame className='rcx-box rcx-box--full rcx-check-box__fake' render={<i aria-hidden='true' />} />
		</CheckBoxLabelFrame>
	);
}

export default CheckBox;
