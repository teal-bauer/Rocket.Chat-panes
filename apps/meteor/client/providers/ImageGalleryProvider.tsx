import { type MouseEvent, type ReactNode, useState } from 'react';

import { ImageGallery } from '../components/ImageGallery';
import { ImageGalleryContext } from '../contexts/ImageGalleryContext';
import ImageGalleryData from '../views/room/ImageGallery/ImageGalleryData';

export type ImageGalleryProviderProps = {
	children: ReactNode;
};

const ImageGalleryProvider = ({ children }: ImageGalleryProviderProps) => {
	const [imageId, setImageId] = useState<string>();
	const [singleImageUrl, setSingleImageUrl] = useState<string>();

	// Every open room has its own provider, so a click only counts in the room it happened in. React events bubble through portals too.
	const handleImageClick = (event: MouseEvent) => {
		const target = event.target as HTMLElement | null;

		if (target?.closest('.rcx-attachment__details')) {
			return setSingleImageUrl(target.dataset.id);
		}
		if (target?.classList.contains('preview-image')) {
			return setSingleImageUrl(target.dataset.id);
		}
		const galleryItem = target?.closest<HTMLElement>('.gallery-item');
		if (galleryItem) {
			return setImageId(galleryItem.dataset.id);
		}
	};

	return (
		<ImageGalleryContext.Provider value={{ imageId: imageId || '', isOpen: !!imageId, onClose: () => setImageId(undefined) }}>
			{/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- delegates clicks from the images inside, which are the interactive elements */}
			<div style={{ display: 'contents' }} onClick={handleImageClick}>
				{children}
			</div>
			{!!singleImageUrl && (
				<ImageGallery images={[{ _id: singleImageUrl, url: singleImageUrl }]} onClose={() => setSingleImageUrl(undefined)} />
			)}
			{!!imageId && <ImageGalleryData />}
		</ImageGalleryContext.Provider>
	);
};

export default ImageGalleryProvider;
