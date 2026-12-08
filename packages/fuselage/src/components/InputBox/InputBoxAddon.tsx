import type { ReactNode } from 'react';

import { InputBoxAddonFrame, type inputBoxAddonSides } from './InputBoxAddon.frames';

export type InputBoxAddonProps = {
	side: keyof typeof inputBoxAddonSides;
	disabled?: boolean;
	children?: ReactNode;
};

/**
 * An addon for the input box.
 */
function InputBoxAddon({ side, disabled, children }: InputBoxAddonProps) {
	return (
		<InputBoxAddonFrame className='rcx-box rcx-box--full rcx-input-box__addon' side={side} muted={disabled || undefined}>
			{children}
		</InputBoxAddonFrame>
	);
}

export default InputBoxAddon;
