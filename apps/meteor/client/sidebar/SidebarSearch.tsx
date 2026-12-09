import { FocusScope } from '@react-aria/focus';
import { Box } from '@rocket.chat/fuselage';
import { FeaturePreview, FeaturePreviewOff, FeaturePreviewOn } from '@rocket.chat/ui-client';

import NavBarSearch from '../navbar/NavBarSearch';
import NavBarAISearch from '../navbar/NavBarSearch/NavBarAISearch';

/** The room search, at the top of the room list. */
const SidebarSearch = () => (
	<Box display='flex' flexShrink={0} paddingBlock={8} paddingInline={4}>
		<FocusScope>
			<FeaturePreview feature='aiSearch'>
				<FeaturePreviewOff>
					<NavBarSearch />
				</FeaturePreviewOff>
				<FeaturePreviewOn>
					<NavBarAISearch />
				</FeaturePreviewOn>
			</FeaturePreview>
		</FocusScope>
	</Box>
);

export default SidebarSearch;
