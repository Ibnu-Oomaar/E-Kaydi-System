import { Module } from "@nestjs/common";
import { createObserveModule } from "@nestjs/observe";
import { AppController } from "@app/app.controller";
import { AppService } from "./app.service";

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    ObserveModule.forRoot({
      appKey: "3EDemxw8irq$$TDE",
      appSecret: "TXvzgyeZP2WpxBWkMn1SW4zLjuqiC&zUpk!o40yr^Rp$P",
      serviceId: "backend",
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
