import {
    Injectable,
    UnauthorizedException,
    ConflictException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { PrismaService } from "./../shared/prisma/prisma.service";
import { SignUpDto } from "./dto/signup.dto";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService
    ) {}

    async signUp(signUpDto: SignUpDto) {
        const { username, email, password } = signUpDto;

        // Check if user already exists
        const existingUser = await this.prisma.user.findFirst({
            where: {
                OR: [{ username }, { email }],
            },
        });

        if (existingUser) {
            throw new ConflictException("Username or email already exists");
        }

        // Hash password with bcrypt
        const saltRounds = 12;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        // Create user
        const user = await this.prisma.user.create({
            data: {
                username,
                email,
                passwordHash,
                avatarUrl: "", // Default empty avatar
                emoji: "💖", // Default emoji
            },
            select: {
                id: true,
                username: true,
                email: true,
                avatarUrl: true,
                emoji: true,
                createdAt: true,
            },
        });

        const token = this.generateToken(user);

        return { user, token };
    }

    async login(loginDto: LoginDto) {
        const { usernameOrEmail, password } = loginDto;

        // Find user by username or email
        const user = await this.prisma.user.findFirst({
            where: {
                OR: [{ username: usernameOrEmail }, { email: usernameOrEmail }],
            },
        });

        if (!user) {
            throw new UnauthorizedException("Invalid credentials");
        }

        // Verify password with bcrypt
        const isValidPassword = await bcrypt.compare(
            password,
            user.passwordHash
        );
        if (!isValidPassword) {
            throw new UnauthorizedException("Invalid credentials");
        }

        const token = this.generateToken(user);

        // Remove password hash from response
        const { passwordHash, ...userWithoutPassword } = user;

        return { user: userWithoutPassword, token };
    }

    private generateToken(user: any) {
        const payload = {
            sub: user.id,
            username: user.username,
            email: user.email,
        };

        return this.jwtService.sign(payload);
    }
}
