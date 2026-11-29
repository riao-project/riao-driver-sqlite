import 'jasmine';
import { ColumnType } from '@riao/dbal';
import { SqliteDataDefinitionBuilder } from '../../src/ddl-builder';
import { SqliteQueryBuilder } from '../../src/query-builder';

describe('SQLite column types', () => {
	it('uses the same dialect types for DDL and queries', () => {
		const ddl = new SqliteDataDefinitionBuilder();
		const types = ddl.getColumnTypes();

		expect(types.INT).toBe('INTEGER');
		expect(types.BIGINT).toBe('INTEGER');
		expect(new SqliteQueryBuilder().getColumnTypes()).toEqual(types);
		expect(ddl.getQueryBuilder().getColumnTypes()).toEqual(types);
		expect(ddl.createColumnType({ name: 'id', type: ColumnType.BIGINT })
			.toDatabaseQuery().sql).toBe('INTEGER');
	});

	it('does not share mutable mappings between builder instances', () => {
		const first = new SqliteDataDefinitionBuilder();
		first.getColumnTypes().INT = 'custom';

		expect(new SqliteDataDefinitionBuilder().getColumnTypes().INT)
			.toBe('INTEGER');
		expect(new SqliteQueryBuilder().getColumnTypes().INT).toBe('INTEGER');
	});
});
