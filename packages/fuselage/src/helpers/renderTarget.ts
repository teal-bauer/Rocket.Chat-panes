import type { ReactElement } from 'react';
import { createElement } from 'react';

import { ariaAndDataAttributes } from './ariaAndDataAttributes';
import { pickWebInteractionHandlers } from './pickWebInteractionHandlers';
import { pickWebPressHandlers } from './pickWebPressHandlers';

export const renderTarget = (
	element: string,
	props: Record<string, unknown>,
	overrides?: Record<string, unknown>,
): ReactElement | undefined =>
	createElement(element, {
		...ariaAndDataAttributes(props as Record<string, unknown> & { testID?: string }),
		...pickWebInteractionHandlers(props),
		...pickWebPressHandlers(props),
		ref: props.ref,
		id: props.id,
		title: props.title,
		role: props.role,
		tabIndex: props.tabIndex,
		style: props.style,
		hidden: props.hidden,
		draggable: props.draggable,
		disabled: props.disabled,
		...overrides,
	});
