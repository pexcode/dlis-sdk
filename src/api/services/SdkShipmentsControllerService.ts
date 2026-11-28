/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BranchLedgerAttributes } from '../models/BranchLedgerAttributes';
import type { CheckBlackListAttribute } from '../models/CheckBlackListAttribute';
import type { ClientAttributes } from '../models/ClientAttributes';
import type { HttpSuccess } from '../models/HttpSuccess';
import type { SdkReturnRequestBody } from '../models/SdkReturnRequestBody';
import type { SdkShipmentsCreationAttributes } from '../models/SdkShipmentsCreationAttributes';
import type { SdkShipmentStatusListBody } from '../models/SdkShipmentStatusListBody';
import type { ShipmentId } from '../models/ShipmentId';
import type { shipmentsAttributes } from '../models/shipmentsAttributes';
import type { ShipmentStatusListItem } from '../models/ShipmentStatusListItem';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SdkShipmentsControllerService {
    /**
     * @param id
     * @returns shipmentsAttributes Ok
     * @throws ApiError
     */
    public static getShipmentDetails(
        id: ShipmentId,
    ): CancelablePromise<shipmentsAttributes> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sdk/v2/shipments/shipment-details/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Return branch-ledger rows for one shipment owned by this SDK app.
     * Empty list when the shipment exists but has no ledger entries yet.
     * @param id
     * @returns BranchLedgerAttributes Ok
     * @throws ApiError
     */
    public static getShipmentLedger(
        id: ShipmentId,
    ): CancelablePromise<Array<BranchLedgerAttributes>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sdk/v2/shipments/{id}/ledger',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Return current status for the given shipment ids belonging to this SDK app.
     * At most 20 ids per request; unknown or out-of-scope ids are omitted.
     * @param requestBody
     * @returns ShipmentStatusListItem Ok
     * @throws ApiError
     */
    public static getShipmentStatusList(
        requestBody: SdkShipmentStatusListBody,
    ): CancelablePromise<Array<ShipmentStatusListItem>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/sdk/v2/shipments/status-list',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param page
     * @param pageSize
     * @returns shipmentsAttributes Ok
     * @throws ApiError
     */
    public static getList(
        page: number = 1,
        pageSize: number = 10,
    ): CancelablePromise<Array<shipmentsAttributes>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/sdk/v2/shipments/list',
            query: {
                'page': page,
                'page_size': pageSize,
            },
        });
    }
    /**
     * @param requestBody
     * @returns shipmentsAttributes Ok
     * @throws ApiError
     */
    public static createNewShipment(
        requestBody: Array<SdkShipmentsCreationAttributes>,
    ): CancelablePromise<Array<shipmentsAttributes>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/sdk/v2/shipments/create',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns HttpSuccess Ok
     * @throws ApiError
     */
    public static sendDataToCEnter(
        requestBody: {
            shipmentIds?: Array<ShipmentId>;
        },
    ): CancelablePromise<HttpSuccess> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/sdk/v2/shipments/sentDataToCenter',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Request that the shipping tenant return this shipment.
     * Operational status is unchanged until the tenant approves or rejects.
     * @param id
     * @param requestBody
     * @returns HttpSuccess Ok
     * @throws ApiError
     */
    public static requestReturn(
        id: ShipmentId,
        requestBody: SdkReturnRequestBody,
    ): CancelablePromise<HttpSuccess> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/sdk/v2/shipments/return-request/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns HttpSuccess Ok
     * @throws ApiError
     */
    public static canceled(
        id: ShipmentId,
    ): CancelablePromise<HttpSuccess> {
        return __request(OpenAPI, {
            method: 'PATCH',
            url: '/sdk/v2/shipments/cancel/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns HttpSuccess Ok
     * @throws ApiError
     */
    public static reportShipment(
        id: ShipmentId,
        requestBody: {
            reportId: number;
        },
    ): CancelablePromise<HttpSuccess> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/sdk/v2/shipments/report/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ClientAttributes Ok
     * @throws ApiError
     */
    public static checkBlackList(
        requestBody: CheckBlackListAttribute,
    ): CancelablePromise<ClientAttributes> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/sdk/v2/shipments/check-black-list',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
