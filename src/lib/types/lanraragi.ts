export interface ArchiveMetadata {
	/** Unique identifier: 40-char SHA1 (`^[0-9a-f]{40}$`) or tankoubon ID (`^TANK_[0-9]{10}$`) */
	arcid: string;
	/** Title of the archive */
	title: string;
	/** Filename of the archive */
	filename: string;
	/** Comma-separated list of tags associated with the archive */
	tags: string;
	/** Summary description of the archive */
	summary: string | null;
	/** Whether the archive is newly added */
	isnew: boolean | string | null;
	/** File extension of the archive */
	extension: string;
	/** Reading progress (page number) */
	progress: number;
	/** Total number of pages in the archive */
	pagecount: number;
	/** Unix timestamp of when the archive was last read */
	lastreadtime: number;
	/** Size of the archive in bytes */
	size: number;
	/** Table of contents entries */
	toc: unknown[];
}

export interface LanraragiConfig {
	baseUrl: string;
	apiKey: string;
}
