
import {
  Injectable,
  ConflictException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';

import { CreateUserDto } from './dto/create-user.dto.js';
import { User, UserDocument } from './dto/user.schema.js';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async register(createUserDto: CreateUserDto) {
    const {
      confirm_password: _confirm_password,
      ...userData
    } = createUserDto;

    const email = userData.email.toLowerCase();

    const existingUser = await this.userModel
      .findOne({ email })
      .exec();

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(
      userData.password,
      12,
    );

    try {
      const user = await this.userModel.create({
        ...userData,
        email,
        password: hashedPassword,
      });

      return {
        message: 'User registered successfully',
        user: {
          id: user._id,
          email: user.email,
          username: user.username,
          phone_number: user.phone_number,
          password:user.password,
          createdAt: user.createdAt,
        },
      };
    } catch (error) {
      if (
        typeof error === 'object'
        && error !== null
        && 'code' in error
        && error.code === 11000
      ) {
        throw new ConflictException(
          'Email or username already registered',
        );
      }

      throw error;
    }
  }
}
