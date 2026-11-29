import { ColumnType } from '@riao/dbal';

export const sqliteColumnTypes = {
	...ColumnType,
	INT: 'INTEGER',
	BIGINT: 'INTEGER',
};
