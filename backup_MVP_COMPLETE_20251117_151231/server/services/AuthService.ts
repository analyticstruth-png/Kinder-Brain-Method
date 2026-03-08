// server/services/AuthService.ts - MATCHES YOUR SCHEMA
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export interface AuthResult {
    success: boolean;
    user?: any;
    error?: string;
    code?: string;
    sessionId?: string;
}

export class AuthService {
    
    /**
     * Authenticate user with email and password - MATCHES YOUR SCHEMA
     */
    async authenticate(email: string, password: string): Promise<AuthResult> {
        try {
            console.log(`🔐 [AuthService] Authenticating: ${email}`);
            
            // Find user by email - USING YOUR ACTUAL SCHEMA FIELDS
            const user = await prisma.user.findUnique({
                where: { email },
                include: {
                    subscriptions: {
                        where: {
                            OR: [
                                { status: 'active' },
                                { status: 'trialing' }
                            ]
                        },
                        orderBy: { createdAt: 'desc' },
                        take: 1
                    },
                    SubscriptionTier: true
                }
            });

            if (!user) {
                return {
                    success: false,
                    error: 'User not found',
                    code: 'USER_NOT_FOUND'
                };
            }

            // Check if user has passwordHash set (YOUR SCHEMA FIELD)
            if (!user.passwordHash) {
                return {
                    success: false,
                    error: 'Password not set. Please setup your password first.',
                    code: 'PASSWORD_NOT_SET'
                };
            }

            // Verify password - USING passwordHash FIELD
            const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
            
            if (!isPasswordValid) {
                return {
                    success: false,
                    error: 'Invalid password',
                    code: 'INVALID_PASSWORD'
                };
            }

            console.log(`✅ [AuthService] Password valid for: ${email}`);

            // Return user data (without passwordHash)
            const { passwordHash, ...userWithoutPassword } = user;
            
            return {
                success: true,
                user: userWithoutPassword
            };

        } catch (error: any) {
            console.error('❌ [AuthService] Authentication error:', error);
            return {
                success: false,
                error: 'Authentication failed',
                code: 'AUTH_ERROR'
            };
        }
    }

    /**
     * Create user session - MATCHES YOUR SESSION MODEL
     */
    async createUserSession(userId: string): Promise<{ success: boolean; sessionId?: string }> {
        try {
            // Generate session token
            const sessionToken = bcrypt.hashSync(userId + Date.now(), 10);
            
            // Create session in database - MATCHING YOUR SCHEMA
            const session = await prisma.session.create({
                data: {
                    userId: userId,
                    sessionToken: sessionToken, // Your schema has this field
                    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
                }
            });

            console.log(`✅ [AuthService] Session created: ${session.id}`);
            
            return {
                success: true,
                sessionId: session.id
            };

        } catch (error: any) {
            console.error('❌ [AuthService] Session creation error:', error);
            return {
                success: false
            };
        }
    }

    /**
     * Validate session
     */
    async validateSession(sessionId: string): Promise<boolean> {
        try {
            const session = await prisma.session.findUnique({
                where: { id: sessionId },
                include: { user: true }
            });

            if (!session) {
                return false;
            }

            // Check if session is expired
            if (session.expiresAt < new Date()) {
                // Delete expired session
                await prisma.session.delete({ where: { id: sessionId } });
                return false;
            }

            return true;

        } catch (error) {
            console.error('Session validation error:', error);
            return false;
        }
    }

    /**
     * Logout user
     */
    async logout(sessionId: string): Promise<boolean> {
        try {
            await prisma.session.delete({
                where: { id: sessionId }
            });
            return true;
        } catch (error) {
            console.error('Logout error:', error);
            return false;
        }
    }

    /**
     * Setup password for user - USING passwordHash FIELD
     */
    async setupPassword(email: string, password: string): Promise<AuthResult> {
        try {
            // Hash password
            const hashedPassword = await bcrypt.hash(password, 12);
            
            // Update user - USING passwordHash FIELD
            const user = await prisma.user.update({
                where: { email },
                data: { passwordHash: hashedPassword },
                include: {
                    subscriptions: {
                        where: {
                            OR: [
                                { status: 'active' },
                                { status: 'trialing' }
                            ]
                        },
                        orderBy: { createdAt: 'desc' },
                        take: 1
                    },
                    SubscriptionTier: true
                }
            });

            // Remove passwordHash from response
            const { passwordHash: _, ...userWithoutPassword } = user;

            return {
                success: true,
                user: userWithoutPassword
            };

        } catch (error: any) {
            console.error('Setup password error:', error);
            return {
                success: false,
                error: 'Failed to setup password',
                code: 'SETUP_PASSWORD_ERROR'
            };
        }
    }

    /**
     * Create or update user with subscription
     */
    async createOrUpdateUser(email: string, name?: string): Promise<AuthResult> {
        try {
            const user = await prisma.user.upsert({
                where: { email },
                update: {
                    name: name,
                    updatedAt: new Date()
                },
                create: {
                    email: email,
                    name: name,
                    passwordHash: await bcrypt.hash('temp123', 12), // Temporary password
                    isVerified: true,
                    role: 'user',
                    SubscriptionTier: {
                        create: {
                            name: 'family',
                            isActive: true
                        }
                    },
                    subscriptions: {
                        create: {
                            plan: 'family',
                            status: 'active'
                        }
                    }
                },
                include: {
                    subscriptions: true,
                    SubscriptionTier: true
                }
            });

            // Remove passwordHash from response
            const { passwordHash, ...userWithoutPassword } = user;

            return {
                success: true,
                user: userWithoutPassword
            };

        } catch (error: any) {
            console.error('Create/update user error:', error);
            return {
                success: false,
                error: 'Failed to create/update user'
            };
        }
    }
}

export default new AuthService();
