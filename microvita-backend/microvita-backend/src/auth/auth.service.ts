import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UsersService } from '../users/users.service';
import { User, UserDocument } from '../users/schemas/user.schema';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async register(registerDto: RegisterDto) {
    const { email, fullname, motdepasse } = registerDto;

    // Check if user exists
    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    // Create user
    const user = await this.usersService.create({
      email,
      fullname,
      motdepasse,
    });

    // Generate token
    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.fullname,
        role: user.role,
      },
      token,
    };
  }

  async login(loginDto: LoginDto) {
  const { email, motdepasse } = loginDto;

  const user = await this.usersService.findByEmail(email);
  if (!user) {
    throw new UnauthorizedException('Invalid credentials');
  }

  const isValid = await this.usersService.validatePassword(user, motdepasse);
  if (!isValid) {
    throw new UnauthorizedException('Invalid credentials');
  }

  const userId = user._id.toString(); // Use _id, not id
  
  await this.userModel.findByIdAndUpdate(userId, { lastLogin: new Date() });

  const token = this.jwtService.sign({
    sub: userId,
    email: user.email,
    role: user.role,
  });

  return {
    user: {
      id: userId,
      email: user.email,
      name: user.fullname,
      role: user.role,
    },
    token,
  };
}

  async validateUser(userId: string) {
  console.log('Validating user with ID:', userId);
  return this.usersService.findById(userId);
}
}