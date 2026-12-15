import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagDiseaseConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    colonyId: {
      displayName: 'ColonyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    concernType: {
      displayName: 'ConcernType';
      multiplicity: false;
      nullable: false;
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
    flagId: {
      displayName: 'FlagId';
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
    governorApprovalRef: {
      displayName: 'GovernorApprovalRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    raisedAt: {
      displayName: 'RaisedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Raise a disease or pest concern flag on a colony, requiring governor review.
   */
  export interface Params {
    readonly colonyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly raisedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raise a disease or pest concern flag on a colony, requiring governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagDiseaseConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagDiseaseConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Raise a disease or pest concern flag on a colony, requiring governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [colonyId]
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flagId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalRef]
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} raisedAt
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagDiseaseConcern extends ActionDefinition<flagDiseaseConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagDiseaseConcern';
    description: 'Raise a disease or pest concern flag on a colony, requiring governor review.';
    displayName: 'Flag Disease Concern';
    modifiedEntities: {
      DiseaseConcernFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: flagDiseaseConcern.ParamsDefinition;
    rid: 'ri.action.flag-disease-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-disease-concern';

    signatures: flagDiseaseConcern.Signatures;
  };
  apiName: 'flagDiseaseConcern';
  type: 'action';
  unsanitizedApiName: 'flag-disease-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagDiseaseConcern: flagDiseaseConcern = {
  apiName: 'flagDiseaseConcern',
  type: 'action',
  unsanitizedApiName: 'flag-disease-concern',
  osdkMetadata: $osdkMetadata,
};
