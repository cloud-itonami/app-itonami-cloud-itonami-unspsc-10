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

export namespace HarvestCoordination {
  export type PropertyKeys =
    | 'colonyId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'harvestedAt'
    | 'harvestId'
    | 'isAuditLedgerEntry'
    | 'productType'
    | 'quantityGrams'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly harvestEvents: $SingleLinkAccessor<ApiaryColony>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ColonyId'
     */
    readonly colonyId: $PropType['string'] | undefined;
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
     *   display name: 'HarvestedAt'
     */
    readonly harvestedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HarvestId'
     */
    readonly harvestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsAuditLedgerEntry'
     */
    readonly isAuditLedgerEntry: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductType'
     */
    readonly productType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityGrams'
     */
    readonly quantityGrams: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HarvestCoordination, HarvestCoordination.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HarvestCoordination.Props = keyof HarvestCoordination.Props,
  > = $Osdk.Instance<HarvestCoordination, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HarvestCoordination.Props = keyof HarvestCoordination.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HarvestCoordination extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HarvestCoordination';
  primaryKeyApiName: 'harvestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HarvestCoordination.ObjectSet;
    props: HarvestCoordination.Props;
    linksType: HarvestCoordination.Links;
    strictProps: HarvestCoordination.StrictProps;
    requiredProps: 'harvestId';
    apiName: 'HarvestCoordination';
    description: 'A record coordinating honey and wax harvest activities from a colony.';
    displayName: 'Harvest Coordination';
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
      harvestEvents: $ObjectMetadata.Link<ApiaryColony, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'harvestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ColonyId'
       */
      colonyId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HarvestedAt'
       */
      harvestedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HarvestId'
       */
      harvestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAuditLedgerEntry'
       */
      isAuditLedgerEntry: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductType'
       */
      productType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityGrams'
       */
      quantityGrams: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.HarvestCoordination';
    status: 'ACTIVE';
    titleProperty: 'harvestId';
    type: 'object';
    visibility: undefined;
  };
}

export const HarvestCoordination = {
  type: 'object',
  apiName: 'HarvestCoordination',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'harvestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HarvestCoordination',
  },
} satisfies HarvestCoordination & { internalDoNotUseMetadata: { rid: string } } as HarvestCoordination;
