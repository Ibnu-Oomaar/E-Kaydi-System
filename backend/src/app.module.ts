import { Module } from "@nestjs/common";
import { createObserveModule } from "@nestjs/observe";
import { AppController } from "@app/app.controller";
import { AppService } from "./app.service";
import ormconfig from "@app/ormconfig";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersModule } from "./users/user.module";
import { BusinessesModule } from "./businesses/business.module";
import { JwtAuthGuard } from "./users/guards/jwt-auth.guard";



export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    TypeOrmModule.forRoot(ormconfig),
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    ObserveModule.forRoot({
      appKey: "3EDemxw8irq$$TDE",
      appSecret: "TXvzgyeZP2WpxBWkMn1SW4zLjuqiC&zUpk!o40yr^Rp$P",
      serviceId: "backend",
    }),
    UsersModule,
    BusinessesModule,
  ],
  controllers: [AppController],
  providers: [AppService , JwtAuthGuard],
})
export class AppModule {
  
}