// server/services/SubscriptionService.ts
// PRODUCTION-READY SUBSCRIPTION SERVICE

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface SubscriptionVerificationResult {
    valid: boolean;
    status?: string;
    plan?: string;
    tier?: any;
    error?: string;
    code?: string;
    details?: string;
}

export class SubscriptionService {
    
    /**
     * Verify user subscription by email - Production ready
     */
    async verifySubscriptionByEmail(email: string): Promise<SubscriptionVerificationResult> {
        try {
            console.log(`🔍 [SubscriptionService] Verifying subscription for: ${email}`);
            
            // 1. Find user by email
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
                    valid: false,
                    error: 'User not found',
                    code: 'USER_NOT_FOUND',
                    details: `No user found with email: ${email}`
                };
            }

            console.log(`✅ [SubscriptionService] User found: ${user.id}`);

            // 2. Check active subscriptions
            if (user.subscriptions && user.subscriptions.length > 0) {
                const activeSub = user.subscriptions[0];
                const isActive = this.isSubscriptionActive(activeSub);
                
                if (isActive) {
                    return {
                        valid: true,
                        status: 'active',
                        plan: activeSub.plan,
                        tier: user.SubscriptionTier,
                        details: `Active subscription: ${activeSub.plan}`
                    };
                }
            }

            // 3. Check subscription tier
            if (user.SubscriptionTier && user.SubscriptionTier.isActive !== false) {
                return {
                    valid: true,
                    status: 'active', 
                    plan: user.SubscriptionTier.name,
                    tier: user.SubscriptionTier,
                    details: `Active subscription tier: ${user.SubscriptionTier.name}`
                };
            }

            // 4. No active subscription found
            return {
                valid: false,
                error: 'No active subscription found',
                code: 'NO_ACTIVE_SUBSCRIPTION',
                details: 'User has no active subscriptions or subscription tier'
            };

        } catch (error: any) {
            console.error('❌ [SubscriptionService] Database error:', error);
            return {
                valid: false,
                error: 'Database verification failed',
                code: 'DATABASE_ERROR',
                details: error?.message || 'Unknown database error'
            };
        }
    }

    /**
     * Check if subscription is active based on status and dates
     */
    private isSubscriptionActive(subscription: any): boolean {
        if (!subscription) return false;

        // Check status
        if (subscription.status === 'active' || subscription.status === 'trialing') {
            return true;
        }

        // Check period end date
        if (subscription.currentPeriodEnd) {
            const periodEnd = new Date(subscription.currentPeriodEnd);
            const now = new Date();
            return periodEnd > now;
        }

        return false;
    }

    /**
     * Get user's subscription details
     */
    async getUserSubscription(userId: string): Promise<SubscriptionVerificationResult> {
        try {
            const user = await prisma.user.findUnique({
                where: { id: userId },
                include: {
                    subscriptions: {
                        orderBy: { createdAt: 'desc' },
                        take: 1
                    },
                    SubscriptionTier: true
                }
            });

            if (!user) {
                return {
                    valid: false,
                    error: 'User not found',
                    code: 'USER_NOT_FOUND'
                };
            }

            return this.verifySubscriptionByEmail(user.email);

        } catch (error: any) {
            console.error('Get user subscription error:', error);
            return {
                valid: false,
                error: 'Failed to get subscription',
                code: 'SUBSCRIPTION_FETCH_ERROR'
            };
        }
    }
}

export default new SubscriptionService();
