import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ApiaryColony } from './ApiaryColony.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ColonyHealthLog {
  export type PropertyKeys =
    | 'capturedAt'
    | 'colonyId'
    | 'confidenceLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAnomalous'
    | 'logEntryId'
    | 'observationType'
    | 'sensorReading'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly healthLogs: $SingleLinkAccessor<ApiaryColony>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapturedAt'
     */
    readonly capturedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColonyId'
     */
    readonly colonyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceLevel'
     */
    readonly confidenceLevel: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAnomalous'
     */
    readonly isAnomalous: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogEntryId'
     */
    readonly logEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ObservationType'
     */
    readonly observationType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SensorReading'
     */
    readonly sensorReading: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ColonyHealthLog, ColonyHealthLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColonyHealthLog.Props = keyof ColonyHealthLog.Props,
  > = $Osdk.Instance<ColonyHealthLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColonyHealthLog.Props = keyof ColonyHealthLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ColonyHealthLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ColonyHealthLog';
  primaryKeyApiName: 'logEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ColonyHealthLog.ObjectSet;
    props: ColonyHealthLog.Props;
    linksType: ColonyHealthLog.Links;
    strictProps: ColonyHealthLog.StrictProps;
    requiredProps: 'logEntryId';
    apiName: 'ColonyHealthLog';
    description: 'An append-only telemetry record of colony health observations captured by the monitoring robot.';
    displayName: 'Colony Health Log';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      healthLogs: $ObjectMetadata.Link<ApiaryColony, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'logEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapturedAt'
       */
      capturedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColonyId'
       */
      colonyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceLevel'
       */
      confidenceLevel: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAnomalous'
       */
      isAnomalous: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogEntryId'
       */
      logEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationType'
       */
      observationType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SensorReading'
       */
      sensorReading: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ColonyHealthLog';
    status: 'ACTIVE';
    titleProperty: 'logEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const ColonyHealthLog = {
  type: 'object',
  apiName: 'ColonyHealthLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'logEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ColonyHealthLog',
  },
} satisfies ColonyHealthLog & { internalDoNotUseMetadata: { rid: string } } as ColonyHealthLog;
