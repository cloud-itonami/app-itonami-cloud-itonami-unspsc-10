import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ColonyHealthLog } from './ColonyHealthLog.js';
import type { PollinationRoute } from './PollinationRoute.js';
import type { DiseaseConcernFlag } from './DiseaseConcernFlag.js';
import type { HarvestCoordination } from './HarvestCoordination.js';
import type { ApiaryOperationsGovernor } from './ApiaryOperationsGovernor.js';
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

export namespace ApiaryColony {
  export type PropertyKeys =
    | 'colonyHealthScore'
    | 'colonyId'
    | 'colonyName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'hiveLocation'
    | 'isQuarantineFlagged'
    | 'lastInspection'
    | 'routeId'
    | 'speciesCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedRoutes: $SingleLinkAccessor<PollinationRoute>;
    readonly colony: ColonyHealthLog.ObjectSet;
    readonly colonyViaDiseaseConcernFlags: DiseaseConcernFlag.ObjectSet;
    readonly colonyViaHarvestEvents: HarvestCoordination.ObjectSet;
    readonly overseenColonies: $SingleLinkAccessor<ApiaryOperationsGovernor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ColonyHealthScore'
     */
    readonly colonyHealthScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColonyId'
     */
    readonly colonyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ColonyName'
     */
    readonly colonyName: $PropType['string'] | undefined;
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
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HiveLocation'
     */
    readonly hiveLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsQuarantineFlagged'
     */
    readonly isQuarantineFlagged: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspection'
     */
    readonly lastInspection: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpeciesCode'
     */
    readonly speciesCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ApiaryColony, ApiaryColony.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApiaryColony.Props = keyof ApiaryColony.Props,
  > = $Osdk.Instance<ApiaryColony, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApiaryColony.Props = keyof ApiaryColony.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApiaryColony extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApiaryColony';
  primaryKeyApiName: 'colonyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApiaryColony.ObjectSet;
    props: ApiaryColony.Props;
    linksType: ApiaryColony.Links;
    strictProps: ApiaryColony.StrictProps;
    requiredProps: 'colonyId';
    apiName: 'ApiaryColony';
    description: 'A managed bee colony with health status, location, and species classification.';
    displayName: 'Apiary Colony';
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
      assignedRoutes: $ObjectMetadata.Link<PollinationRoute, false>;
      colony: $ObjectMetadata.Link<ColonyHealthLog, true>;
      colonyViaDiseaseConcernFlags: $ObjectMetadata.Link<DiseaseConcernFlag, true>;
      colonyViaHarvestEvents: $ObjectMetadata.Link<HarvestCoordination, true>;
      overseenColonies: $ObjectMetadata.Link<ApiaryOperationsGovernor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'colonyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ColonyHealthScore'
       */
      colonyHealthScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColonyId'
       */
      colonyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColonyName'
       */
      colonyName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HiveLocation'
       */
      hiveLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsQuarantineFlagged'
       */
      isQuarantineFlagged: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspection'
       */
      lastInspection: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpeciesCode'
       */
      speciesCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ApiaryColony';
    status: 'ACTIVE';
    titleProperty: 'colonyId';
    type: 'object';
    visibility: undefined;
  };
}

export const ApiaryColony = {
  type: 'object',
  apiName: 'ApiaryColony',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'colonyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApiaryColony',
  },
} satisfies ApiaryColony & { internalDoNotUseMetadata: { rid: string } } as ApiaryColony;
