import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";
import type { CreateMerchantBody, CreatePromotionBody, ErrorResponse, HealthStatus, ListPromotionsParams, Merchant, Promotion, UpdateMerchantBody, UpdatePromotionBody } from "./api.schemas";
import { customFetch } from "../custom-fetch";
import type { ErrorType, BodyType } from "../custom-fetch";
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
/**
 * Returns server health status
 * @summary Health check
 */
export declare const getHealthCheckUrl: () => string;
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary List all merchants
 */
export declare const getListMerchantsUrl: () => string;
export declare const listMerchants: (options?: RequestInit) => Promise<Merchant[]>;
export declare const getListMerchantsQueryKey: () => readonly ["/api/merchants"];
export declare const getListMerchantsQueryOptions: <TData = Awaited<ReturnType<typeof listMerchants>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listMerchants>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listMerchants>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListMerchantsQueryResult = NonNullable<Awaited<ReturnType<typeof listMerchants>>>;
export type ListMerchantsQueryError = ErrorType<unknown>;
/**
 * @summary List all merchants
 */
export declare function useListMerchants<TData = Awaited<ReturnType<typeof listMerchants>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listMerchants>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create merchant profile
 */
export declare const getCreateMerchantUrl: () => string;
export declare const createMerchant: (createMerchantBody: CreateMerchantBody, options?: RequestInit) => Promise<Merchant>;
export declare const getCreateMerchantMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createMerchant>>, TError, {
        data: BodyType<CreateMerchantBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createMerchant>>, TError, {
    data: BodyType<CreateMerchantBody>;
}, TContext>;
export type CreateMerchantMutationResult = NonNullable<Awaited<ReturnType<typeof createMerchant>>>;
export type CreateMerchantMutationBody = BodyType<CreateMerchantBody>;
export type CreateMerchantMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Create merchant profile
 */
export declare const useCreateMerchant: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createMerchant>>, TError, {
        data: BodyType<CreateMerchantBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createMerchant>>, TError, {
    data: BodyType<CreateMerchantBody>;
}, TContext>;
/**
 * @summary Get merchant by ID
 */
export declare const getGetMerchantUrl: (id: string) => string;
export declare const getMerchant: (id: string, options?: RequestInit) => Promise<Merchant>;
export declare const getGetMerchantQueryKey: (id: string) => readonly [`/api/merchants/${string}`];
export declare const getGetMerchantQueryOptions: <TData = Awaited<ReturnType<typeof getMerchant>>, TError = ErrorType<ErrorResponse>>(id: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMerchant>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMerchant>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMerchantQueryResult = NonNullable<Awaited<ReturnType<typeof getMerchant>>>;
export type GetMerchantQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get merchant by ID
 */
export declare function useGetMerchant<TData = Awaited<ReturnType<typeof getMerchant>>, TError = ErrorType<ErrorResponse>>(id: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMerchant>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update merchant profile
 */
export declare const getUpdateMerchantUrl: (id: string) => string;
export declare const updateMerchant: (id: string, updateMerchantBody: UpdateMerchantBody, options?: RequestInit) => Promise<Merchant>;
export declare const getUpdateMerchantMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateMerchant>>, TError, {
        id: string;
        data: BodyType<UpdateMerchantBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateMerchant>>, TError, {
    id: string;
    data: BodyType<UpdateMerchantBody>;
}, TContext>;
export type UpdateMerchantMutationResult = NonNullable<Awaited<ReturnType<typeof updateMerchant>>>;
export type UpdateMerchantMutationBody = BodyType<UpdateMerchantBody>;
export type UpdateMerchantMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Update merchant profile
 */
export declare const useUpdateMerchant: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateMerchant>>, TError, {
        id: string;
        data: BodyType<UpdateMerchantBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateMerchant>>, TError, {
    id: string;
    data: BodyType<UpdateMerchantBody>;
}, TContext>;
/**
 * @summary Get current user's merchant profile
 */
export declare const getGetMyMerchantUrl: () => string;
export declare const getMyMerchant: (options?: RequestInit) => Promise<Merchant>;
export declare const getGetMyMerchantQueryKey: () => readonly ["/api/merchants/me"];
export declare const getGetMyMerchantQueryOptions: <TData = Awaited<ReturnType<typeof getMyMerchant>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyMerchant>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMyMerchant>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMyMerchantQueryResult = NonNullable<Awaited<ReturnType<typeof getMyMerchant>>>;
export type GetMyMerchantQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get current user's merchant profile
 */
export declare function useGetMyMerchant<TData = Awaited<ReturnType<typeof getMyMerchant>>, TError = ErrorType<ErrorResponse>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMyMerchant>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary List active promotions
 */
export declare const getListPromotionsUrl: (params?: ListPromotionsParams) => string;
export declare const listPromotions: (params?: ListPromotionsParams, options?: RequestInit) => Promise<Promotion[]>;
export declare const getListPromotionsQueryKey: (params?: ListPromotionsParams) => readonly ["/api/promotions", ...ListPromotionsParams[]];
export declare const getListPromotionsQueryOptions: <TData = Awaited<ReturnType<typeof listPromotions>>, TError = ErrorType<unknown>>(params?: ListPromotionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPromotions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPromotions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPromotionsQueryResult = NonNullable<Awaited<ReturnType<typeof listPromotions>>>;
export type ListPromotionsQueryError = ErrorType<unknown>;
/**
 * @summary List active promotions
 */
export declare function useListPromotions<TData = Awaited<ReturnType<typeof listPromotions>>, TError = ErrorType<unknown>>(params?: ListPromotionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPromotions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a promotion
 */
export declare const getCreatePromotionUrl: () => string;
export declare const createPromotion: (createPromotionBody: CreatePromotionBody, options?: RequestInit) => Promise<Promotion>;
export declare const getCreatePromotionMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPromotion>>, TError, {
        data: BodyType<CreatePromotionBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createPromotion>>, TError, {
    data: BodyType<CreatePromotionBody>;
}, TContext>;
export type CreatePromotionMutationResult = NonNullable<Awaited<ReturnType<typeof createPromotion>>>;
export type CreatePromotionMutationBody = BodyType<CreatePromotionBody>;
export type CreatePromotionMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Create a promotion
 */
export declare const useCreatePromotion: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createPromotion>>, TError, {
        data: BodyType<CreatePromotionBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createPromotion>>, TError, {
    data: BodyType<CreatePromotionBody>;
}, TContext>;
/**
 * @summary Get promotion by ID
 */
export declare const getGetPromotionUrl: (id: string) => string;
export declare const getPromotion: (id: string, options?: RequestInit) => Promise<Promotion>;
export declare const getGetPromotionQueryKey: (id: string) => readonly [`/api/promotions/${string}`];
export declare const getGetPromotionQueryOptions: <TData = Awaited<ReturnType<typeof getPromotion>>, TError = ErrorType<ErrorResponse>>(id: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPromotion>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getPromotion>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetPromotionQueryResult = NonNullable<Awaited<ReturnType<typeof getPromotion>>>;
export type GetPromotionQueryError = ErrorType<ErrorResponse>;
/**
 * @summary Get promotion by ID
 */
export declare function useGetPromotion<TData = Awaited<ReturnType<typeof getPromotion>>, TError = ErrorType<ErrorResponse>>(id: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPromotion>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update a promotion
 */
export declare const getUpdatePromotionUrl: (id: string) => string;
export declare const updatePromotion: (id: string, updatePromotionBody: UpdatePromotionBody, options?: RequestInit) => Promise<Promotion>;
export declare const getUpdatePromotionMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePromotion>>, TError, {
        id: string;
        data: BodyType<UpdatePromotionBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updatePromotion>>, TError, {
    id: string;
    data: BodyType<UpdatePromotionBody>;
}, TContext>;
export type UpdatePromotionMutationResult = NonNullable<Awaited<ReturnType<typeof updatePromotion>>>;
export type UpdatePromotionMutationBody = BodyType<UpdatePromotionBody>;
export type UpdatePromotionMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Update a promotion
 */
export declare const useUpdatePromotion: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updatePromotion>>, TError, {
        id: string;
        data: BodyType<UpdatePromotionBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updatePromotion>>, TError, {
    id: string;
    data: BodyType<UpdatePromotionBody>;
}, TContext>;
/**
 * @summary Delete a promotion
 */
export declare const getDeletePromotionUrl: (id: string) => string;
export declare const deletePromotion: (id: string, options?: RequestInit) => Promise<void>;
export declare const getDeletePromotionMutationOptions: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deletePromotion>>, TError, {
        id: string;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deletePromotion>>, TError, {
    id: string;
}, TContext>;
export type DeletePromotionMutationResult = NonNullable<Awaited<ReturnType<typeof deletePromotion>>>;
export type DeletePromotionMutationError = ErrorType<ErrorResponse>;
/**
 * @summary Delete a promotion
 */
export declare const useDeletePromotion: <TError = ErrorType<ErrorResponse>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deletePromotion>>, TError, {
        id: string;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deletePromotion>>, TError, {
    id: string;
}, TContext>;
/**
 * @summary Admin - list all merchants
 */
export declare const getAdminListMerchantsUrl: () => string;
export declare const adminListMerchants: (options?: RequestInit) => Promise<Merchant[]>;
export declare const getAdminListMerchantsQueryKey: () => readonly ["/api/admin/merchants"];
export declare const getAdminListMerchantsQueryOptions: <TData = Awaited<ReturnType<typeof adminListMerchants>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListMerchants>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminListMerchants>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminListMerchantsQueryResult = NonNullable<Awaited<ReturnType<typeof adminListMerchants>>>;
export type AdminListMerchantsQueryError = ErrorType<unknown>;
/**
 * @summary Admin - list all merchants
 */
export declare function useAdminListMerchants<TData = Awaited<ReturnType<typeof adminListMerchants>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListMerchants>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Admin - list all promotions
 */
export declare const getAdminListPromotionsUrl: () => string;
export declare const adminListPromotions: (options?: RequestInit) => Promise<Promotion[]>;
export declare const getAdminListPromotionsQueryKey: () => readonly ["/api/admin/promotions"];
export declare const getAdminListPromotionsQueryOptions: <TData = Awaited<ReturnType<typeof adminListPromotions>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListPromotions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminListPromotions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminListPromotionsQueryResult = NonNullable<Awaited<ReturnType<typeof adminListPromotions>>>;
export type AdminListPromotionsQueryError = ErrorType<unknown>;
/**
 * @summary Admin - list all promotions
 */
export declare function useAdminListPromotions<TData = Awaited<ReturnType<typeof adminListPromotions>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminListPromotions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Admin - delete a merchant
 */
export declare const getAdminDeleteMerchantUrl: (id: string) => string;
export declare const adminDeleteMerchant: (id: string, options?: RequestInit) => Promise<void>;
export declare const getAdminDeleteMerchantMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteMerchant>>, TError, {
        id: string;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminDeleteMerchant>>, TError, {
    id: string;
}, TContext>;
export type AdminDeleteMerchantMutationResult = NonNullable<Awaited<ReturnType<typeof adminDeleteMerchant>>>;
export type AdminDeleteMerchantMutationError = ErrorType<unknown>;
/**
 * @summary Admin - delete a merchant
 */
export declare const useAdminDeleteMerchant: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteMerchant>>, TError, {
        id: string;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminDeleteMerchant>>, TError, {
    id: string;
}, TContext>;
/**
 * @summary Admin - delete a promotion
 */
export declare const getAdminDeletePromotionUrl: (id: string) => string;
export declare const adminDeletePromotion: (id: string, options?: RequestInit) => Promise<void>;
export declare const getAdminDeletePromotionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeletePromotion>>, TError, {
        id: string;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminDeletePromotion>>, TError, {
    id: string;
}, TContext>;
export type AdminDeletePromotionMutationResult = NonNullable<Awaited<ReturnType<typeof adminDeletePromotion>>>;
export type AdminDeletePromotionMutationError = ErrorType<unknown>;
/**
 * @summary Admin - delete a promotion
 */
export declare const useAdminDeletePromotion: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeletePromotion>>, TError, {
        id: string;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminDeletePromotion>>, TError, {
    id: string;
}, TContext>;
/**
 * @summary Admin - update a promotion
 */
export declare const getAdminUpdatePromotionUrl: (id: string) => string;
export declare const adminUpdatePromotion: (id: string, updatePromotionBody: UpdatePromotionBody, options?: RequestInit) => Promise<Promotion>;
export declare const getAdminUpdatePromotionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdatePromotion>>, TError, {
        id: string;
        data: BodyType<UpdatePromotionBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminUpdatePromotion>>, TError, {
    id: string;
    data: BodyType<UpdatePromotionBody>;
}, TContext>;
export type AdminUpdatePromotionMutationResult = NonNullable<Awaited<ReturnType<typeof adminUpdatePromotion>>>;
export type AdminUpdatePromotionMutationBody = BodyType<UpdatePromotionBody>;
export type AdminUpdatePromotionMutationError = ErrorType<unknown>;
/**
 * @summary Admin - update a promotion
 */
export declare const useAdminUpdatePromotion: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminUpdatePromotion>>, TError, {
        id: string;
        data: BodyType<UpdatePromotionBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminUpdatePromotion>>, TError, {
    id: string;
    data: BodyType<UpdatePromotionBody>;
}, TContext>;
export {};
//# sourceMappingURL=api.d.ts.map