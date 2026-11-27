import type { Plugin } from 'vite';

export type SharedChunksRole = 'producer' | 'consumer';

export interface SharedChunksOptions {
    role?: SharedChunksRole;
    /**
     * consumer 是否启用。默认 false（子应用独立打包不生效）。
     * 也可通过环境变量 SHARED_CHUNKS=1 / VITE_SHARED_CHUNKS=1 打开。
     */
    enabled?: boolean;
    envFile?: string;
    publicPath?: string;
    consumerSharedDir?: string;
    autoDiscover?: boolean;
    /** 额外强制共享的包名（与 .env PACKAGES、packages/* 自动发现合并） */
    packages?: string[];
    excludePackages?: string[];
    minAppCount?: number;
    consumerApps?: string[];
    consumerRoots?: string[];
}

export declare const sharedChunks: (options?: SharedChunksOptions) => Plugin | Plugin[];

export declare const createSharedChunksPlugin: typeof sharedChunks;

export declare const createRulesFromPackages: (...args: any[]) => any;
export declare const loadSharedChunksEnv: (...args: any[]) => any;
export declare const collectAppRuntimePackages: (...args: any[]) => any;
export declare const createRulesFromDiscoveredPackages: (...args: any[]) => any;
export declare const dedupeScanRoots: (...args: any[]) => any;
export declare const discoverSharedPackages: (...args: any[]) => any;
export declare const resolveSharedRules: (...args: any[]) => any;
