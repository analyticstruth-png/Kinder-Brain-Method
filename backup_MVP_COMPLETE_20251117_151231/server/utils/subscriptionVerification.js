// server/utils/subscriptionVerification.js
// USES YOUR EXACT PRISMA SCHEMA FIELDS

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * Verifies subscription status using YOUR exact database schema
 * Based on your models: 
 * - User has: subscriptions[], SubscriptionTier, subscriptionTierId
 * - Subscription has: plan, status, stripeId, currentPeriodEnd
 * - SubscriptionTier has: name, price, isActive
 */
async function verifyUserSubscription(userId) {
    try {
        console.log(`🔍 Verifying subscription for user ID: ${userId}`);
        
        // Get user with ALL subscription data based on your exact schema
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                subscriptions: {  // Your actual field name is plural 'subscriptions'
                    include: {
                        // Note: Your Subscription model doesn't have a 'tier' relation
                        // It has: plan, status, stripeId, currentPeriodEnd
                    }
                },
                SubscriptionTier: true  // Your direct tier relation on User
            }
        });

        if (!user) {
            return { 
                valid: false, 
                error: 'User not found in database',
                code: 'USER_NOT_FOUND'
            };
        }

        console.log('📊 User subscription data:', {
            id: user.id,
            email: user.email,
            subscriptionTier: user.SubscriptionTier,
            subscriptionTierId: user.subscriptionTierId,
            subscriptionsCount: user.subscriptions?.length || 0
        });

        // Check 1: User has direct SubscriptionTier (your schema has this relation)
        if (user.SubscriptionTier && user.SubscriptionTier.isActive !== false) {
            return {
                valid: true,
                status: 'active',
                plan: user.SubscriptionTier.name,
                tier: user.SubscriptionTier,
                source: 'user_direct_tier',
                details: `User has active tier: ${user.SubscriptionTier.name}`
            };
        }

        // Check 2: User has active subscriptions (plural - your actual field name)
        if (user.subscriptions && user.subscriptions.length > 0) {
            const activeSubscription = user.subscriptions.find(sub => 
                isSubscriptionActive(sub)
            );
            
            if (activeSubscription) {
                return {
                    valid: true,
                    status: 'active',
                    plan: activeSubscription.plan,
                    source: 'user_subscriptions',
                    details: `Active subscription found: ${activeSubscription.plan}`
                };
            }
        }

        return { 
            valid: false, 
            error: 'No active subscription found in database',
            code: 'NO_ACTIVE_SUBSCRIPTION',
            userEmail: user.email,
            details: 'User has no active SubscriptionTier or valid subscriptions'
        };

    } catch (error) {
        console.error('❌ Database verification error:', error);
        return { 
            valid: false, 
            error: 'Database verification failed',
            code: 'DATABASE_ERROR',
            details: error.message
        };
    }
}

/**
 * Check if a subscription is active based on YOUR Subscription model fields
 */
function isSubscriptionActive(subscription) {
    if (!subscription) return false;

    console.log('🔍 Checking subscription:', {
        id: subscription.id,
        plan: subscription.plan,
        status: subscription.status,
        currentPeriodEnd: subscription.currentPeriodEnd
    });

    // Check status field (your Subscription model has 'status')
    if (subscription.status === 'active' || subscription.status === 'trialing') {
        return true;
    }

    // Check current period end (your Subscription model has 'currentPeriodEnd')
    if (subscription.currentPeriodEnd) {
        const periodEnd = new Date(subscription.currentPeriodEnd);
        const now = new Date();
        return periodEnd > now;
    }

    return false;
}

/**
 * Verify subscription by email - perfect for login flow
 */
async function verifySubscriptionByEmail(email) {
    try {
        console.log(`📧 Verifying subscription for email: ${email}`);
        
        // Find user by email with minimal data first
        const user = await prisma.user.findUnique({
            where: { email: email },
            select: { 
                id: true, 
                email: true,
                subscriptionTierId: true // Check if they have a tier
            }
        });

        if (!user) {
            return { 
                valid: false, 
                error: 'No user found with this email address',
                code: 'EMAIL_NOT_FOUND',
                details: `No account found for: ${email}`
            };
        }

        console.log(`✅ User found: ${user.email} (ID: ${user.id})`);
        
        // If user has subscriptionTierId, they likely have a subscription
        if (user.subscriptionTierId) {
            console.log(`📋 User has subscriptionTierId: ${user.subscriptionTierId}`);
        }

        return await verifyUserSubscription(user.id);
        
    } catch (error) {
        console.error('❌ Email verification error:', error);
        return { 
            valid: false, 
            error: 'Email verification failed',
            code: 'EMAIL_VERIFICATION_ERROR',
            details: error.message
        };
    }
}

/**
 * Quick verification for login - optimized for performance
 */
async function quickVerifySubscription(email) {
    try {
        // Quick check: see if user exists and has subscriptionTierId
        const user = await prisma.user.findUnique({
            where: { email: email },
            select: { 
                id: true,
                subscriptionTierId: true,
                subscriptions: {
                    where: {
                        status: 'active'
                    },
                    take: 1,
                    select: {
                        plan: true,
                        status: true
                    }
                }
            }
        });

        if (!user) {
            return { valid: false, error: 'User not found' };
        }

        // Check if user has active subscription tier or active subscriptions
        const hasActiveTier = !!user.subscriptionTierId;
        const hasActiveSubscriptions = user.subscriptions.length > 0;

        if (hasActiveTier || hasActiveSubscriptions) {
            return {
                valid: true,
                status: 'active',
                plan: user.subscriptions[0]?.plan || 'standard',
                source: 'quick_verify',
                details: `User has active subscription data`
            };
        }

        return { valid: false, error: 'No active subscription data' };

    } catch (error) {
        console.error('Quick verification error:', error);
        return { valid: false, error: 'Verification failed' };
    }
}

/**
 * Fallback verification using localStorage
 */
function verifySubscriptionFallback(email) {
    try {
        console.log('🔄 Using fallback verification for:', email);
        
        const userData = localStorage.getItem('paidUser');
        
        if (userData) {
            const user = JSON.parse(userData);
            if (user.email === email) {
                // Check various possible subscription indicators
                const isActive = user.subscriptionStatus === 'active' || 
                               user.status === 'active' ||
                               user.isPaidUser === true ||
                               user.subscriptionTierId !== undefined;

                if (isActive) {
                    return {
                        valid: true,
                        status: 'active',
                        plan: user.plan || 'family',
                        source: 'localStorage_fallback',
                        details: 'Using localStorage fallback data'
                    };
                }
            }
        }

        // Check standalone subscription status
        const subscriptionStatus = localStorage.getItem('subscriptionStatus');
        if (subscriptionStatus === 'active') {
            return {
                valid: true,
                status: 'active',
                plan: 'family',
                source: 'localStorage_status',
                details: 'Using localStorage status'
            };
        }
        
        return { 
            valid: false, 
            error: 'No subscription data in localStorage',
            code: 'NO_FALLBACK_DATA'
        };
        
    } catch (error) {
        return { 
            valid: false, 
            error: 'Fallback verification failed' 
        };
    }
}

module.exports = {
    verifyUserSubscription,
    verifySubscriptionByEmail,
    verifySubscriptionFallback,
    quickVerifySubscription
};
