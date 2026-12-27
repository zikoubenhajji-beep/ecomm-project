import { Injectable } from '@nestjs/common';
import { User, UserDocument } from './entities/user.entity.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto.js';


@Injectable()
export class userService {
    constructor(
        @InjectModel(User.name) private userModel:
        Model<UserDocument>,
    ) {}
    create(data: CreateUserDto) {
       return this.userModel.create(data);
    }
    findOne(id: string) {
      return this.userModel.findById(id);
  }
}
