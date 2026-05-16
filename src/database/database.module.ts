import { Module } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DatabaseService } from './database.service';
import { sequelizeProvider } from './mssql/connection/connection.mssql';
@Module({
	providers: [
		...sequelizeProvider,
		DatabaseService,
		JwtService,
	],
	exports: [
		DatabaseService,
	]
})
export class DatabaseModule {}
