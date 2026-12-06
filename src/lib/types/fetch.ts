export type LocalRequestInit = RequestInit & {
	targetAddressSpace?: 'local' | 'loopback';
};
