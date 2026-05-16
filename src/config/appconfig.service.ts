import { Injectable } from '@nestjs/common';

@Injectable()
export class AppConfigService {
	private readonly envConfig: { [key: string]: any } = {};

	constructor() {
		/*app configurations*/
		this.envConfig.app = {
			port: process.env.APP_PORT || 3000,
			environment: process.env.ENVIRONMENT
		};

		/*database*/
		this.envConfig.db = {
			mssql: {
				dialect: 'mssql',
				database: process.env.MSSQL_DATABASE,
				username: process.env.MSSQL_USERNAME,
				password: process.env.MSSQL_PASSWORD,
				host: process.env.MSSQL_SERVER,
				port: Number(process.env.MSSQL_PORT),
				dialectOptions: {
					options: {
						connectTimeout: 15000,
						requestTimeout: 300000
					}
				},
				pool: {
					max: 5,
					min: 0,
					acquire: 30000,
					idle: 10000
				},
				trustServerCertificate: Boolean(process.env.MSSQL_TRUST_SERVER_CERTIFICATE)
			}
		};

		/*JWT / token settings*/
		this.envConfig.tokenMetadata = {
			appAtSecret: process.env.JWT_ACCESS_TOKEN_SECRET
		};
	}

	get(key: string): any {
		return this.envConfig[key];
	}
}
