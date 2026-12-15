import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logColonyHealth {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    colonyId: {
      displayName: 'ColonyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isAnomalous: {
      displayName: 'IsAnomalous';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logEntryId: {
      displayName: 'LogEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationType: {
      displayName: 'ObservationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorReading: {
      displayName: 'SensorReading';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Record a new colony health observation from robot telemetry into the append-only log.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly colonyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAnomalous?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logEntryId: ActionParam.PrimitiveType<'string'>;

    readonly observationType: ActionParam.PrimitiveType<'string'>;

    readonly sensorReading: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new colony health observation from robot telemetry into the append-only log.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logColonyHealth.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logColonyHealth.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new colony health observation from robot telemetry into the append-only log.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"string">} [colonyId]
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAnomalous]
 * @param {ActionParam.PrimitiveType<"string">} logEntryId
 * @param {ActionParam.PrimitiveType<"string">} observationType
 * @param {ActionParam.PrimitiveType<"double">} sensorReading
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logColonyHealth extends ActionDefinition<logColonyHealth.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logColonyHealth';
    description: 'Record a new colony health observation from robot telemetry into the append-only log.';
    displayName: 'Log Colony Health';
    modifiedEntities: {
      ColonyHealthLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logColonyHealth.ParamsDefinition;
    rid: 'ri.action.log-colony-health';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-colony-health';

    signatures: logColonyHealth.Signatures;
  };
  apiName: 'logColonyHealth';
  type: 'action';
  unsanitizedApiName: 'log-colony-health';
  osdkMetadata: typeof $osdkMetadata;
}

export const logColonyHealth: logColonyHealth = {
  apiName: 'logColonyHealth',
  type: 'action',
  unsanitizedApiName: 'log-colony-health',
  osdkMetadata: $osdkMetadata,
};
