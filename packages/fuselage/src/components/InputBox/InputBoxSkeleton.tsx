import { InputBoxSkeletonFrame } from './InputBoxSkeleton.frames';
import { pickWebAttributes } from '../../helpers/pickWebAttributes';
import type { WebDivAttributes } from '../../types/WebBoundProps';
import { BoxTransforms } from '../Box/BoxTransforms';
import { useFrameBoxTransform } from '../Box/useFrameBoxTransform';
import { Skeleton } from '../Skeleton';

export type InputBoxSkeletonProps = WebDivAttributes;

/** The place of an input box while its content loads. */
const InputBoxSkeleton = ({ className, onScroll, ...props }: InputBoxSkeletonProps) => {
	// What a wrapper above the skeleton, like `Margins`, hands the Box it used to be lands on the skeleton
	const transformed = useFrameBoxTransform({
		className: ['rcx-box rcx-box--full rcx-skeleton__input', className].filter(Boolean).join(' '),
		onScroll,
	});

	return (
		<InputBoxSkeletonFrame className={transformed.className} render={<div {...pickWebAttributes(props)} onScroll={transformed.onScroll} />}>
			<BoxTransforms.Provider value={null}>
				<Skeleton width='100%' />
			</BoxTransforms.Provider>
		</InputBoxSkeletonFrame>
	);
};

export default InputBoxSkeleton;
