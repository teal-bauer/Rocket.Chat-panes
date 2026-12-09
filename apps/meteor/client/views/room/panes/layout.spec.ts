import type { Layout, Split } from './layout';
import {
	activateView,
	allViews,
	arrange,
	equalize,
	group,
	groupOf,
	groups,
	normalize,
	openInPane,
	parseLayout,
	placeAtEdge,
	placeBetween,
	placeView,
	project,
	removeView,
	resizeSplit,
} from './layout';

const minimum = { width: 300, height: 200 };
const screen = { x: 0, y: 0, width: 1200, height: 800 };

const names = (layout: Layout | undefined): string => {
	if (!layout) {
		return '-';
	}
	if (layout.type === 'group') {
		return `[${layout.views.join(',')}]`;
	}
	return `${layout.axis === 'row' ? 'row' : 'col'}(${layout.children.map(names).join(' ')})`;
};

const sizesOf = (layout: Layout | undefined) =>
	layout?.type === 'split' ? layout.sizes.map((size) => Math.round(size * 1000) / 1000) : [];

describe('panes layout', () => {
	it('replaces repeated ids when restoring a layout', () => {
		const restored = parseLayout({
			type: 'split',
			id: 'split:0',
			axis: 'row',
			sizes: [0.5, 0.5],
			children: [
				{ type: 'group', id: 'group:0', views: ['a'], active: 'a' },
				{ type: 'group', id: 'group:0', views: ['b'], active: 'b' },
			],
		}) as Split;
		expect(new Set(restored.children.map((child) => child.id)).size).toBe(2);
	});

	it('does not reuse the ids of a restored layout', () => {
		const restored = parseLayout({
			type: 'split',
			id: 'split:0',
			axis: 'row',
			sizes: [0.5, 0.5],
			children: [
				{ type: 'group', id: 'group:0', views: ['a'], active: 'a' },
				{ type: 'group', id: 'group:1', views: ['b'], active: 'b' },
			],
		});
		const next = placeView(restored, 'c', 'b', 'tab');
		expect(groups(next as Layout).map((item) => item.views)).toEqual([['a'], ['b', 'c']]);
		expect(new Set([group(['x']).id, group(['y']).id]).size).toBe(2);
	});

	it('splits the pane that is dropped on and leaves its neighbours alone', () => {
		const two = placeView(group(['a']), 'b', 'a', 'right') as Layout;
		const three = placeView(two, 'c', 'b', 'right');

		expect(names(three)).toBe('row([a] [b] [c])');
		expect(sizesOf(three)).toEqual([0.5, 0.25, 0.25]);
	});

	it('nests a split that runs across the parent', () => {
		const two = placeView(group(['a']), 'b', 'a', 'right') as Layout;

		expect(names(placeView(two, 'c', 'b', 'below'))).toBe('row([a] col([b] [c]))');
	});

	it('gives every pane an equal share when a view is dropped between two panes', () => {
		const three = placeView(placeView(group(['a']), 'b', 'a', 'right') as Layout, 'c', 'b', 'right') as Split;
		const four = placeBetween(three, 'd', three.id, 1);

		expect(names(four)).toBe('row([a] [d] [b] [c])');
		expect(sizesOf(four)).toEqual([0.25, 0.25, 0.25, 0.25]);
	});

	it('moves a view dropped between panes out of its old place', () => {
		const three = placeView(placeView(group(['a']), 'b', 'a', 'right') as Layout, 'c', 'b', 'right') as Split;

		expect(names(placeBetween(three, 'c', three.id, 1))).toBe('row([a] [c] [b])');
		expect(sizesOf(placeBetween(three, 'c', three.id, 1))).toEqual([1 / 3, 1 / 3, 1 / 3].map((size) => Math.round(size * 1000) / 1000));
	});

	it('does nothing when a pane is dropped on a divider that disappears with it', () => {
		const two = placeView(group(['a']), 'b', 'a', 'right') as Split;

		expect(placeBetween(two, 'b', two.id, 1)).toBe(two);
	});

	it('shares the space equally when a view is dropped on the workspace edge', () => {
		const two = placeView(group(['a']), 'b', 'a', 'right') as Layout;
		const three = placeAtEdge(two, 'c', 'left');

		expect(names(three)).toBe('row([c] [a] [b])');
		expect(sizesOf(three)).toEqual([0.333, 0.333, 0.333]);
		expect(names(placeAtEdge(two, 'c', 'below'))).toBe('col(row([a] [b]) [c])');
	});

	it('tabs a view into a pane and activates it', () => {
		const two = placeView(group(['a']), 'b', 'a', 'right') as Layout;
		const tabbed = placeView(two, 'b', 'a', 'tab');

		expect(names(tabbed)).toBe('[a,b]');
		expect(groupOf(tabbed, 'a')?.active).toBe('b');
	});

	it('splits a view out of its own tab group', () => {
		const tabbed = group(['a', 'b']);

		expect(names(placeView(tabbed, 'b', 'a', 'right'))).toBe('row([a] [b])');
	});

	it('collapses a split when its last other pane closes', () => {
		const two = placeView(group(['a']), 'b', 'a', 'right') as Layout;

		expect(names(removeView(two, 'a'))).toBe('[b]');
		expect(removeView(group(['a']), 'a')).toBeUndefined();
	});

	it('hands a closed pane back to its neighbours in proportion', () => {
		const three = placeView(placeView(group(['a']), 'b', 'a', 'right') as Layout, 'c', 'b', 'right') as Layout;

		expect(sizesOf(removeView(three, 'b'))).toEqual([0.667, 0.333]);
	});

	it('picks the next tab when the active one closes', () => {
		const tabs = group(['a', 'b', 'c'], 'b');

		expect(groupOf(removeView(tabs, 'b'), 'c')?.active).toBe('c');
	});

	it('opens a room in place of the focused pane, or focuses it if it is already open', () => {
		const two = placeView(group(['a']), 'b', 'a', 'right') as Layout;

		expect(names(openInPane(two, 'b', 'c'))).toBe('row([a] [c])');
		expect(names(openInPane(two, 'b', 'a'))).toBe('row([a] [b])');
		expect(names(openInPane(undefined, undefined, 'a'))).toBe('[a]');
	});

	it('resizes between two panes without letting either vanish', () => {
		const two = placeView(group(['a']), 'b', 'a', 'right') as Split;

		expect(sizesOf(resizeSplit(two, two.id, 0, 0.2))).toEqual([0.7, 0.3]);
		expect(sizesOf(resizeSplit(two, two.id, 0, 5))).toEqual([0.95, 0.05]);
		expect(sizesOf(resizeSplit(two, two.id, 0, -5))).toEqual([0.05, 0.95]);
	});

	it('equalizes shares', () => {
		const two = placeView(group(['a']), 'b', 'a', 'right') as Split;

		expect(sizesOf(equalize(resizeSplit(two, two.id, 0, 0.2)))).toEqual([0.5, 0.5]);
	});

	it('equalizes only the splits along one axis', () => {
		const nested = placeView(arrange([['a'], ['b']], undefined, 'columns'), 'c', 'b', 'below') as Split;
		const inner = nested.children[1] as Split;
		const skewed = resizeSplit(resizeSplit(nested, nested.id, 0, 0.2), inner.id, 0, 0.2) as Split;

		const evenColumns = equalize(skewed, 'row') as Split;
		expect(evenColumns.sizes).toEqual([0.5, 0.5]);
		expect((evenColumns.children[1] as Split).sizes).toEqual([0.7, 0.3]);

		const evenRows = equalize(skewed, 'column') as Split;
		expect(evenRows.sizes).not.toEqual([0.5, 0.5]);
		expect((evenRows.children[1] as Split).sizes).toEqual([0.5, 0.5]);
	});

	it('arranges the same views in columns, rows, a grid or tabs', () => {
		const views = ['a', 'b', 'c', 'd', 'e'];

		const single = views.map((view) => [view]);
		expect(names(arrange(single, undefined, 'columns'))).toBe('row([a] [b] [c] [d] [e])');
		expect(names(arrange(single, undefined, 'rows'))).toBe('col([a] [b] [c] [d] [e])');
		expect(names(arrange(single, undefined, 'grid'))).toBe('col(row([a] [b] [c]) row([d] [e]))');
		expect(names(arrange(single, 'c', 'tabs'))).toBe('[a,b,c,d,e]');
		expect(groups(arrange(single, 'c', 'tabs') as Layout)[0].active).toBe('c');
		expect(arrange([], undefined, 'grid')).toBeUndefined();
	});

	it('keeps the tabs of a pane together when arranging, unless spreading them out', () => {
		const tabGroups = [['a', 'b'], ['c'], ['d', 'e']];

		expect(names(arrange(tabGroups, 'e', 'columns'))).toBe('row([a,b] [c] [d,e])');
		expect(groups(arrange(tabGroups, 'e', 'columns') as Layout)[2].active).toBe('e');
		expect(names(arrange(tabGroups, undefined, 'grid'))).toBe('col(row([a,b] [c]) [d,e])');
		expect(names(arrange(tabGroups, undefined, 'spread'))).toBe('col(row([a] [b] [c]) row([d] [e]))');
		expect(names(arrange([['a', 'b', 'c']], undefined, 'columns'))).toBe('row([a] [b] [c])');
	});

	it('gives the focused pane the larger part in the main arrangement', () => {
		const main = arrange([['a'], ['b', 'c'], ['d']], 'c', 'main') as Split;

		expect(names(main)).toBe('row([b,c] col([a] [d]))');
		expect(main.sizes).toEqual([0.6, 0.4]);
	});

	it('merges a split into a parent that runs the same way', () => {
		const inner: Layout = { type: 'split', id: 'i', axis: 'row', children: [group(['b']), group(['c'])], sizes: [0.5, 0.5] };
		const outer: Layout = { type: 'split', id: 'o', axis: 'row', children: [group(['a']), inner], sizes: [0.5, 0.5] };

		expect(names(normalize(outer))).toBe('row([a] [b] [c])');
		expect(sizesOf(normalize(outer))).toEqual([0.5, 0.25, 0.25]);
	});

	describe('project', () => {
		it('lays panes out by share and places a divider between each pair', () => {
			const three = placeAtEdge(placeView(group(['a']), 'b', 'a', 'right'), 'c', 'right') as Layout;
			const { visible, dividers } = project(three, screen, minimum);

			expect(visible.map((item) => Math.round(item.bounds.width))).toEqual([400, 400, 400]);
			expect(dividers.map((item) => item.bounds.x)).toEqual([400, 800]);
		});

		it('keeps a narrow pane at its minimum and takes the space from the others', () => {
			const two = placeView(group(['a']), 'b', 'a', 'right') as Split;
			const { visible } = project(resizeSplit(two, two.id, 0, -0.44), screen, minimum);

			expect(visible.map((item) => item.bounds.width)).toEqual([300, 900]);
		});

		it('shows a split as tabs when its panes cannot all have their minimum', () => {
			const four = arrange([['a'], ['b'], ['c'], ['d']], undefined, 'columns') as Layout;
			const { visible } = project(four, { ...screen, width: 1000 }, minimum, 'c');

			expect(visible).toHaveLength(1);
			expect(visible[0].group.views).toEqual(['a', 'b', 'c', 'd']);
			expect(visible[0].group.active).toBe('c');
		});

		it('shows everything as tabs when narrow', () => {
			const { visible } = project(arrange([['a'], ['b']], undefined, 'columns') as Layout, screen, minimum, undefined, true);

			expect(visible).toHaveLength(1);
		});

		it('collapses only the part that does not fit', () => {
			const layout = placeView(placeView(group(['a']), 'b', 'a', 'right') as Layout, 'c', 'b', 'below') as Layout;
			const { visible } = project(layout, { ...screen, height: 350 }, minimum);

			expect(visible.map((item) => item.group.views)).toEqual([['a'], ['b', 'c']]);
		});
	});

	describe('parseLayout', () => {
		it('round-trips a stored layout', () => {
			const layout = placeView(placeView(group(['a']), 'b', 'a', 'right') as Layout, 'c', 'b', 'below') as Layout;

			expect(names(parseLayout(JSON.parse(JSON.stringify(layout))))).toBe(names(layout));
		});

		it('rejects anything else', () => {
			expect(parseLayout(null)).toBeUndefined();
			expect(parseLayout({ type: 'split', id: 'x', axis: 'row', sizes: [1], children: [{ type: 'nope' }] })).toBeUndefined();
			expect(parseLayout({ type: 'group', id: 'x', views: [1], active: 'a' })).toBeUndefined();
		});
	});

	it('lists every view', () => {
		expect(allViews(arrange([['a'], ['b'], ['c']], undefined, 'grid'))).toEqual(['a', 'b', 'c']);
		expect(allViews(activateView(group(['a', 'b']), 'b'))).toEqual(['a', 'b']);
	});
});
