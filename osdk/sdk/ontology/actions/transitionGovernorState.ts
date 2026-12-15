import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transitionGovernorState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerEntries: {
      displayName: 'AuditLedgerEntries';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorState: {
      displayName: 'GovernorState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRoboticsEnabled: {
      displayName: 'IsRoboticsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastStateTransition: {
      displayName: 'LastStateTransition';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    policyVersion: {
      displayName: 'PolicyVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Change the operational state of the apiary operations governor actor.
   */
  export interface Params {
    readonly auditLedgerEntries?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorState: ActionParam.PrimitiveType<'string'>;

    readonly isRoboticsEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastStateTransition: ActionParam.PrimitiveType<'timestamp'>;

    readonly policyVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Change the operational state of the apiary operations governor actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transitionGovernorState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transitionGovernorState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Change the operational state of the apiary operations governor actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [auditLedgerEntries]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorState
 * @param {ActionParam.PrimitiveType<"boolean">} [isRoboticsEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastStateTransition
 * @param {ActionParam.PrimitiveType<"string">} policyVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transitionGovernorState extends ActionDefinition<transitionGovernorState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transitionGovernorState';
    description: 'Change the operational state of the apiary operations governor actor.';
    displayName: 'Transition Governor State';
    modifiedEntities: {
      ApiaryOperationsGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: transitionGovernorState.ParamsDefinition;
    rid: 'ri.action.transition-governor-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transition-governor-state';

    signatures: transitionGovernorState.Signatures;
  };
  apiName: 'transitionGovernorState';
  type: 'action';
  unsanitizedApiName: 'transition-governor-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const transitionGovernorState: transitionGovernorState = {
  apiName: 'transitionGovernorState',
  type: 'action',
  unsanitizedApiName: 'transition-governor-state',
  osdkMetadata: $osdkMetadata,
};
