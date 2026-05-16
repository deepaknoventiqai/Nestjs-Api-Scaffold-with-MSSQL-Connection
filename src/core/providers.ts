import { AppConfigService } from '@app/config/appconfig.service';
import { DatabaseModule } from '@app/database/database.module';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { EncryptionModule } from './encryption/encryption.module';
import { AuthGuard } from './guards/authorization.guard';
import { RolesGuard } from './guards/roles.guard';
import ApiLogger from './logger/api-logger';
import AppLogger from './logger/app-logger';

const getProviders = (): any[] => {
	return [
		AppConfigService,
		AppLogger,
		ApiLogger,
		JwtService,
		{ provide: APP_GUARD, useClass: AuthGuard },
		{ provide: APP_GUARD, useClass: RolesGuard }
	];
};

const importProviders = (): any[] => {
	return [ConfigModule.forRoot({ envFilePath: '.env' }),
         DatabaseModule,
          EncryptionModule
        ];
};

const exportProviders = (): any[] => {
	return [AppConfigService, AppLogger, ApiLogger,
         DatabaseModule,
          EncryptionModule,
           JwtService];
};

export { exportProviders, getProviders, importProviders };
