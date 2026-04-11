import { JwtService } from '@nestjs/jwt';
import { Model } from 'mongoose';
import { UsersService } from '../users/users.service';
import { UserDocument } from '../users/schemas/user.schema';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private usersService;
    private jwtService;
    private userModel;
    constructor(usersService: UsersService, jwtService: JwtService, userModel: Model<UserDocument>);
    register(registerDto: RegisterDto): Promise<{
        user: {
            id: any;
            email: string;
            name: string;
            role: import("../users/schemas/user.schema").UserRole;
        };
        token: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            role: import("../users/schemas/user.schema").UserRole;
        };
        token: string;
    }>;
    validateUser(userId: string): Promise<UserDocument>;
}
