import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MicrogreensController } from './microgreens.controller';
import { MicrogreensService } from './microgreens.service';
import { Microgreen, MicrogreenSchema } from './schemas/microgreen.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Microgreen.name, schema: MicrogreenSchema },
    ]),
  ],
  controllers: [MicrogreensController],
  providers: [MicrogreensService],
  exports: [MicrogreensService],
})
export class MicrogreensModule {}