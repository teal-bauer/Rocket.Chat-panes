import { InputBoxWrapperFrame, wrapperPaintOf } from './InputBoxWrapper.frames';
import type { InputValidity } from './useInputValidity';
import { pickWebAttributes } from '../../helpers/pickWebAttributes';
import type { WebLabelAttributes } from '../../types/WebBoundProps';
import { BoxTransforms } from '../Box/BoxTransforms';
import { useFrameBoxTransform } from '../Box/useFrameBoxTransform';
import { LabelContext } from '../Label/LabelBase';

export type InputBoxWrapperProps = WebLabelAttributes & {
	invisible?: boolean;
	validity: InputValidity;
	layout: 'regular' | 'flush' | 'textarea' | 'textarea-flush' | 'small';
	endAddonFlush?: boolean;
};

/** The box an input and its addons share, outlined as the input would be on its own. */
const InputBoxWrapper = ({ className, invisible, validity, layout, endAddonFlush, children, onScroll, ...props }: InputBoxWrapperProps) => {
	// What a wrapper above the box, like `Margins`, hands the Box it used to be lands on the box, and not on the field in it
	const transformed = useFrameBoxTransform({
		className: [
			'rcx-box rcx-box--animated rcx-box--full rcx-input-box__wrapper',
			endAddonFlush && 'rcx-input-box__wrapper--end-addon-flush',
			className,
		]
			.filter(Boolean)
			.join(' '),
		onScroll,
	});

	return (
		<LabelContext.Provider value={true}>
			<InputBoxWrapperFrame
				className={transformed.className}
				layout={layout}
				paint={wrapperPaintOf(validity)}
				invisible={invisible || undefined}
				// oxlint-disable-next-line jsx-a11y/label-has-associated-control -- the label wraps the field its frame renders as children
				render={<label {...pickWebAttributes(props)} onScroll={transformed.onScroll} />}
			>
				<BoxTransforms.Provider value={null}>{children}</BoxTransforms.Provider>
			</InputBoxWrapperFrame>
		</LabelContext.Provider>
	);
};

export default InputBoxWrapper;
