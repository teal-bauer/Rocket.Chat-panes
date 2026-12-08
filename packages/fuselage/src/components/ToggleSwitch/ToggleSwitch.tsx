import type { ToggleSwitchContract } from './ToggleSwitch.contract';
import { ToggleSwitchFakeFrame, ToggleSwitchInputFrame, ToggleSwitchLabelFrame } from './ToggleSwitch.frames';
import { ariaAndDataAttributes } from '../../helpers/ariaAndDataAttributes';
import type { WebInputProps } from '../../types/WebAttributes';

export type ToggleSwitchProps = WebInputProps<ToggleSwitchContract>;

function ToggleSwitch(props: ToggleSwitchProps) {
	const { className, labelChildren } = props;

	return (
		<ToggleSwitchLabelFrame className={['rcx-box rcx-box--full', 'rcx-toggle-switch', className].filter(Boolean).join(' ')}>
			{labelChildren}
			<ToggleSwitchInputFrame
				className='rcx-box rcx-box--full rcx-toggle-switch__input'
				render={
					<input
						{...ariaAndDataAttributes(props)}
						type='checkbox'
						ref={props.ref}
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
						onChange={props.onChange}
						onBlur={props.onBlur}
						onFocus={props.onFocus}
						onClick={props.onClick}
						onKeyDown={props.onKeyDown}
					/>
				}
			/>
			<ToggleSwitchFakeFrame className='rcx-box rcx-box--full rcx-toggle-switch__fake' render={<i aria-hidden='true' />} />
		</ToggleSwitchLabelFrame>
	);
}

export default ToggleSwitch;
