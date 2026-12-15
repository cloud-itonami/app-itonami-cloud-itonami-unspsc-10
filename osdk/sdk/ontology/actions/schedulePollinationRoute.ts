import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace schedulePollinationRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedYield: {
      displayName: 'EstimatedYield';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isRouteActive: {
      displayName: 'IsRouteActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeName: {
      displayName: 'RouteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetSiteAddress: {
      displayName: 'TargetSiteAddress';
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
   * Create or update a pollination route assignment linking a colony to a target site.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedYield?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRouteActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly routeId: ActionParam.PrimitiveType<'string'>;

    readonly routeName: ActionParam.PrimitiveType<'string'>;

    readonly scheduledEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetSiteAddress: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a pollination route assignment linking a colony to a target site.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: schedulePollinationRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<schedulePollinationRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a pollination route assignment linking a colony to a target site.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedYield]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRouteActive]
 * @param {ActionParam.PrimitiveType<"string">} routeId
 * @param {ActionParam.PrimitiveType<"string">} routeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"string">} targetSiteAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface schedulePollinationRoute extends ActionDefinition<schedulePollinationRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'schedulePollinationRoute';
    description: 'Create or update a pollination route assignment linking a colony to a target site.';
    displayName: 'Schedule Pollination Route';
    modifiedEntities: {
      PollinationRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: schedulePollinationRoute.ParamsDefinition;
    rid: 'ri.action.schedule-pollination-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-pollination-route';

    signatures: schedulePollinationRoute.Signatures;
  };
  apiName: 'schedulePollinationRoute';
  type: 'action';
  unsanitizedApiName: 'schedule-pollination-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const schedulePollinationRoute: schedulePollinationRoute = {
  apiName: 'schedulePollinationRoute',
  type: 'action',
  unsanitizedApiName: 'schedule-pollination-route',
  osdkMetadata: $osdkMetadata,
};
