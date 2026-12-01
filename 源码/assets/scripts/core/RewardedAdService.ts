export interface LampsRewardedVideoResult {
    ok?: boolean;
    code?: string;
    message?: string;
    data?: { ok?: boolean } | null;
}

export interface LampsGame {
    showRewardedVideo: (options?: {
        source?: string;
    }) => Promise<LampsRewardedVideoResult>;
}

export interface RewardedAdResult {
    completed: boolean;
    preview?: boolean;
    message?: string;
    reason?: 'busy' | 'timeout' | 'not_completed' | 'failed';
    error?: unknown;
}

type XiuxianGlobal = typeof globalThis & {
    LampsGame?: LampsGame;
};

function getLampsGame(): LampsGame | undefined {
    return (globalThis as XiuxianGlobal).LampsGame;
}

export class RewardedAdService {
    private static busy = false;

    public static hasProvider(): boolean {
        return typeof getLampsGame()?.showRewardedVideo === 'function';
    }

    public static isBusy(): boolean {
        return this.busy;
    }

    public static async showRewarded(
        placement = 'generic',
    ): Promise<RewardedAdResult> {
        if (this.busy) {
            return {
                completed: false,
                reason: 'busy',
            };
        }

        this.busy = true;
        try {
            const lampsGame = getLampsGame();
            if (!lampsGame || typeof lampsGame.showRewardedVideo !== 'function') {
                return {
                    completed: false,
                    reason: 'failed',
                    message: '广告接口尚未就绪，请稍后重试。',
                    error: new Error('lamps_ad_unavailable'),
                };
            }

            let result: LampsRewardedVideoResult;
            try {
                result = await lampsGame.showRewardedVideo({
                    source: placement,
                });
            } catch (error) {
                return {
                    completed: false,
                    reason: 'failed',
                    message:
                        error instanceof Error ? error.message : undefined,
                    error,
                };
            }

            if (result?.ok === true) {
                return { completed: true };
            }

            return {
                completed: false,
                reason: 'not_completed',
                message: result?.message || '观看视频失败，请重试',
                error: result,
            };
        } finally {
            this.busy = false;
        }
    }
}
