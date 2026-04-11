import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Microgreen, MicrogreenDocument } from './schemas/microgreen.schema';
import { CreateMicrogreenDto } from './dto/create-microgreen.dto';
import { UpdateMicrogreenDto } from './dto/update-microgreen.dto';

@Injectable()
export class MicrogreensService {
  constructor(
    @InjectModel(Microgreen.name) private microgreenModel: Model<MicrogreenDocument>,
  ) {}

  async create(createMicrogreenDto: CreateMicrogreenDto): Promise<Microgreen> {
    const newMicrogreen = new this.microgreenModel({
      ...createMicrogreenDto,
      id: new Date().getTime().toString(),
    });
    return newMicrogreen.save();
  }

  async findAll(): Promise<Microgreen[]> {
    return this.microgreenModel.find().exec();
  }

  async findOne(id: string): Promise<Microgreen> {
    const microgreen = await this.microgreenModel.findOne({ id }).exec();
    if (!microgreen) {
      throw new NotFoundException(`Microgreen with id ${id} not found`);
    }
    return microgreen;
  }

  async update(id: string, updateMicrogreenDto: UpdateMicrogreenDto): Promise<Microgreen> {
    const microgreen = await this.microgreenModel
      .findOneAndUpdate({ id }, updateMicrogreenDto, { new: true })
      .exec();
    if (!microgreen) {
      throw new NotFoundException(`Microgreen with id ${id} not found`);
    }
    return microgreen;
  }

  async remove(id: string): Promise<void> {
    const result = await this.microgreenModel.findOneAndDelete({ id }).exec();
    if (!result) {
      throw new NotFoundException(`Microgreen with id ${id} not found`);
    }
  }

  async search(query: string): Promise<Microgreen[]> {
    return this.microgreenModel
      .find({
        nom: { $regex: query, $options: 'i' },
      })
      .exec();
  }
}