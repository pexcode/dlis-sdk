import { ApiCall } from "./api-handler";
import { OpenAPI } from "./api/core/OpenAPI";
import { branchesAttributes } from "./api/models/branchesAttributes";
import { CalculateCostAttributes } from "./api/models/CalculateCostAttributes";
import { CheckBlackListAttribute } from "./api/models/CheckBlackListAttribute";
import { HttpSuccess } from "./api/models/HttpSuccess";
import { SdkInfoAttributes } from "./api/models/SdkInfoAttributes";
import { ShippingServiceData } from "./api/models/ShippingServiceData";
import { regionsAttributes } from "./api/models/regionsAttributes";
import { citiesAttributes } from "./api/models/citiesAttributes";
import { BranchLedgerAttributes } from "./api/models/BranchLedgerAttributes";
import { SdkLedgerOverview } from "./api/models/SdkLedgerOverview";
import { SdkControllerService } from "./api/services/SdkControllerService";

import { SdkRegionsControllerService } from "./api/services/SdkRegionsControllerService";
import { tenantsAttributes } from "./api/models/tenantsAttributes";
import { SdkShipmentsControllerService } from "./api/services/SdkShipmentsControllerService";
import { shipmentsAttributes } from "./api/models/shipmentsAttributes";
import { SdkShipmentsCreationAttributes } from "./api/models/SdkShipmentsCreationAttributes";
import { ShipmentStatusListItem } from "./api/models/ShipmentStatusListItem";

const SDK_api_ver = "v3";

export class DLISystem {
  constructor(baseUrl:string ,tokenKey: string) {
    OpenAPI.TOKEN = tokenKey
    OpenAPI.BASE = baseUrl
    OpenAPI.HEADERS = { 'x-version': SDK_api_ver }
  }

  async GetList(page: number = 1, pageSize: number = 10,): Promise<shipmentsAttributes[]> {
    const { result, error } = await ApiCall(() => SdkShipmentsControllerService.getList(page, pageSize))
    if (result) {
      return result;
    }
    throw error;
  }

  async getCompanyListOfCity(): Promise<branchesAttributes[]> {
    const { result, error } = await ApiCall(() => SdkControllerService.getListOfCity())
    if (result) {
      return result;
    }
    throw error;
  }

  async MyInfo(): Promise<SdkInfoAttributes> {
    const { result, error } = await ApiCall<SdkInfoAttributes>(() => SdkControllerService.getMyInfo())
    if (result) {
      return result;
    }
    throw error;
  }
  
  async GetMyTenantInfo(): Promise<tenantsAttributes> {
    const { result, error } = await ApiCall<tenantsAttributes>(() => SdkControllerService.getMyTenant())
    if (result) {
      return result;
    }
    throw error;
  }

  async getTenantBranches(): Promise<branchesAttributes[]> {
    const { result, error } = await ApiCall<branchesAttributes[]>(() => SdkControllerService.getTenantBranches())
    if (result) {
      return result;
    }
    throw error;
  }


  async GetShipmentDetails(id: string): Promise<shipmentsAttributes> {
    const { result, error } = await ApiCall(() => SdkShipmentsControllerService.getShipmentDetails(id))
    if (result) {
      return result;
    }
    throw error;
  }

  /**
   * Return current status for the given shipment ids belonging to this SDK app.
   * At most 20 ids per request; unknown or out-of-scope ids are omitted.
   */
  async GetShipmentStatusList(shipmentIds: string[]): Promise<ShipmentStatusListItem[]> {
    const { result, error } = await ApiCall(() =>
      SdkShipmentsControllerService.getShipmentStatusList({ shipmentIds })
    )
    if (result) {
      return result;
    }
    throw error;
  }

  async CheckBlackList(query: CheckBlackListAttribute): Promise<CheckBlackListAttribute> {
    const { result, error } = await ApiCall(() => SdkShipmentsControllerService.checkBlackList(query))
    if (result) {
      return result;
    }
    throw error;
  }

  async CancelOne(shipmentId: string): Promise<HttpSuccess> {
    const { result, error } = await ApiCall(() => SdkShipmentsControllerService.canceled(shipmentId))
    if (result) {
      return result;
    }
    throw error;
  }

  async reportShipment(shipmentId: string, body: any): Promise<HttpSuccess> {
    const { result, error } = await ApiCall(() => SdkShipmentsControllerService.reportShipment(shipmentId, body))
    if (result) {
      return result;
    }
    throw error;
  }

  async CreateShipment(payload: SdkShipmentsCreationAttributes[]): Promise<shipmentsAttributes[]> {
    const { result, error } = await ApiCall(() => SdkShipmentsControllerService.createNewShipment(payload))
    if (result) {
      return result;
    }
    throw error;
  }

  async RequestToReturnShipment(shipmentId: string,reason:string): Promise<HttpSuccess> {
    const { result, error } = await ApiCall(() => SdkShipmentsControllerService.requestReturn(shipmentId,{reason:reason}))
    if (result) {
      return result;
    }
    throw error;
  }

  async CalculateCost(params: CalculateCostAttributes): Promise<ShippingServiceData> {
    const { result, error } = await ApiCall(() => SdkControllerService.calculateCost(params))
    if (result) {
      return result;
    }
    throw error;
  }

  async SendDataToCenter(shipmentId: string[]): Promise<HttpSuccess> {
    const { result, error } = await ApiCall(() => SdkShipmentsControllerService.sendDataToCEnter({shipmentIds: shipmentId}))
    if (result) {
      return result;
    }
    throw error;
  }

  async GetRegionsList(countryId: number): Promise<regionsAttributes[]> {
    const { result, error } = await ApiCall(() => SdkRegionsControllerService.getRegions(countryId))
    if (result) {
      return result;
    }
    throw error;
  }

  async GetCitiesListInByRegion(regionId: number): Promise<citiesAttributes[]> {
    const { result, error } = await ApiCall(() => SdkRegionsControllerService.getCities(regionId))
    if (result) {
      return result;
    }
    throw error;
  }

  async GetMyLedger(year?: number, month?: number): Promise<BranchLedgerAttributes[]> {
    const { result, error } = await ApiCall(() => SdkControllerService.getLedgerList(year, month))
    if (result) {
      return result;
    }
    throw error;
  }

  async GetMyLedgerOverview(): Promise<SdkLedgerOverview> {
    const { result, error } = await ApiCall(() => SdkControllerService.getLedgerOverView())
    if (result) {
      return result;
    }
    throw error;
  }
  
  async GetShipmentLedger(shipmentId:string): Promise<Array<BranchLedgerAttributes>> {
    const { result, error } = await ApiCall(() => SdkShipmentsControllerService.getShipmentLedger(shipmentId))
    if (result) {
      return result;
    }
    throw error;
  }

  async SetWebhook(payload: {
    host: string;
    webhookToken: string;
    path: string;
  }): Promise<HttpSuccess> {
    const { result, error } = await ApiCall(() => SdkControllerService.setWebhook(payload))
    if (result) {
      return result;
    }
    throw error;
  }
}
