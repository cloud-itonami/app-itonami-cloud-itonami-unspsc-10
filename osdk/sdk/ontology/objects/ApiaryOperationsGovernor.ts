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

export namespace ApiaryOperationsGovernor {
  export type PropertyKeys =
    | 'auditLedgerEntries'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'governorState'
    | 'isRoboticsEnabled'
    | 'lastStateTransition'
    | 'policyVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governor: ApiaryColony.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditLedgerEntries'
     */
    readonly auditLedgerEntries: $PropType['integer'] | undefined;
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
    readonly governorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernorState'
     */
    readonly governorState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRoboticsEnabled'
     */
    readonly isRoboticsEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastStateTransition'
     */
    readonly lastStateTransition: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyVersion'
     */
    readonly policyVersion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ApiaryOperationsGovernor, ApiaryOperationsGovernor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApiaryOperationsGovernor.Props = keyof ApiaryOperationsGovernor.Props,
  > = $Osdk.Instance<ApiaryOperationsGovernor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApiaryOperationsGovernor.Props = keyof ApiaryOperationsGovernor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApiaryOperationsGovernor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApiaryOperationsGovernor';
  primaryKeyApiName: 'governorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApiaryOperationsGovernor.ObjectSet;
    props: ApiaryOperationsGovernor.Props;
    linksType: ApiaryOperationsGovernor.Links;
    strictProps: ApiaryOperationsGovernor.StrictProps;
    requiredProps: 'governorId';
    apiName: 'ApiaryOperationsGovernor';
    description: 'The governance actor that gates operations, enforces policy, and maintains the audit ledger.';
    displayName: 'Apiary Operations Governor';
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
      governor: $ObjectMetadata.Link<ApiaryColony, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'governorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditLedgerEntries'
       */
      auditLedgerEntries: $PropertyDef<'integer', 'nullable', 'single'>;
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
      governorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorState'
       */
      governorState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRoboticsEnabled'
       */
      isRoboticsEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastStateTransition'
       */
      lastStateTransition: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyVersion'
       */
      policyVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ApiaryOperationsGovernor';
    status: 'ACTIVE';
    titleProperty: 'governorId';
    type: 'object';
    visibility: undefined;
  };
}

export const ApiaryOperationsGovernor = {
  type: 'object',
  apiName: 'ApiaryOperationsGovernor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'governorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApiaryOperationsGovernor',
  },
} satisfies ApiaryOperationsGovernor & { internalDoNotUseMetadata: { rid: string } } as ApiaryOperationsGovernor;
