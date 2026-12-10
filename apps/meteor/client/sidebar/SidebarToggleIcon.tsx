/** A window with its left panel and a chevron: pointing left to collapse the sidebar, right to expand it. */
const SidebarToggleIcon = ({ collapsed, size = 20 }: { collapsed: boolean; size?: number }) => (
	<svg
		width={size}
		height={size}
		viewBox='0 0 20 20'
		fill='none'
		stroke='currentColor'
		strokeWidth='1.5'
		strokeLinecap='round'
		strokeLinejoin='round'
		aria-hidden
	>
		<rect x='2.75' y='3.75' width='14.5' height='12.5' rx='2' />
		<path d='M7.75 3.75v12.5' />
		<path d={collapsed ? 'M11.5 7.75 13.75 10 11.5 12.25' : 'M14 7.75 11.75 10 14 12.25'} />
	</svg>
);

export default SidebarToggleIcon;
