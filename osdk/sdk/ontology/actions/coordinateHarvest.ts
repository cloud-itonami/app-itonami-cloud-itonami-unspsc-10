import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateHarvest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    colonyId: {
      displayName: 'ColonyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    harvestedAt: {
      displayName: 'HarvestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    harvestId: {
      displayName: 'HarvestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAuditLedgerEntry: {
      displayName: 'IsAuditLedgerEntry';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityGrams: {
      displayName: 'QuantityGrams';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a honey or wax harvest event and append it to the audit ledger.
   */
  export interface Params {
    readonly colonyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly harvestId: ActionParam.PrimitiveType<'string'>;

    readonly isAuditLedgerEntry?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly quantityGrams: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a honey or wax harvest event and append it to the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateHarvest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateHarvest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a honey or wax harvest event and append it to the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [colonyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestedAt
 * @param {ActionParam.PrimitiveType<"string">} harvestId
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuditLedgerEntry]
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"integer">} quantityGrams
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateHarvest extends ActionDefinition<coordinateHarvest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateHarvest';
    description: 'Record a honey or wax harvest event and append it to the audit ledger.';
    displayName: 'Coordinate Harvest';
    modifiedEntities: {
      HarvestCoordination: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateHarvest.ParamsDefinition;
    rid: 'ri.action.coordinate-harvest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-harvest';

    signatures: coordinateHarvest.Signatures;
  };
  apiName: 'coordinateHarvest';
  type: 'action';
  unsanitizedApiName: 'coordinate-harvest';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateHarvest: coordinateHarvest = {
  apiName: 'coordinateHarvest',
  type: 'action',
  unsanitizedApiName: 'coordinate-harvest',
  osdkMetadata: $osdkMetadata,
};
