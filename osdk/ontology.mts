import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-unspsc-10 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objApiaryColony = defineObject({
  apiName: "ApiaryColony",
  displayName: "Apiary Colony",
  pluralDisplayName: "Apiary Colonys",
  description: "A managed bee colony with health status, location, and species classification.",
  primaryKeyPropertyApiName: "colonyId",
  titlePropertyApiName: "colonyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    colonyId: str(),
    colonyName: str(),
    speciesCode: str(),
    hiveLocation: str(),
    colonyHealthScore: dbl(),
    isQuarantineFlagged: bool(),
    lastInspection: ts(),
    routeId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPollinationRoute = defineObject({
  apiName: "PollinationRoute",
  displayName: "Pollination Route",
  pluralDisplayName: "Pollination Routes",
  description: "A scheduled pollination service route connecting apiary colonies to target sites.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeName: str(),
    targetSiteAddress: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    estimatedYield: dbl(),
    isRouteActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColonyHealthLog = defineObject({
  apiName: "ColonyHealthLog",
  displayName: "Colony Health Log",
  pluralDisplayName: "Colony Health Logs",
  description: "An append-only telemetry record of colony health observations captured by the monitoring robot.",
  primaryKeyPropertyApiName: "logEntryId",
  titlePropertyApiName: "logEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logEntryId: str(),
    observationType: str(),
    sensorReading: dbl(),
    confidenceLevel: dbl(),
    capturedAt: ts(),
    isAnomalous: bool(),
    colonyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiseaseConcernFlag = defineObject({
  apiName: "DiseaseConcernFlag",
  displayName: "Disease Concern Flag",
  pluralDisplayName: "Disease Concern Flags",
  description: "A governance-gated flag raised when disease or pest indicators are detected.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    concernType: str(),
    severityLevel: int(),
    raisedAt: ts(),
    isResolved: bool(),
    governorApprovalRef: str(),
    colonyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestCoordination = defineObject({
  apiName: "HarvestCoordination",
  displayName: "Harvest Coordination",
  pluralDisplayName: "Harvest Coordinations",
  description: "A record coordinating honey and wax harvest activities from a colony.",
  primaryKeyPropertyApiName: "harvestId",
  titlePropertyApiName: "harvestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    harvestId: str(),
    productType: str(),
    quantityGrams: int(),
    harvestedAt: ts(),
    isAuditLedgerEntry: bool(),
    colonyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApiaryOperationsGovernor = defineObject({
  apiName: "ApiaryOperationsGovernor",
  displayName: "Apiary Operations Governor",
  pluralDisplayName: "Apiary Operations Governors",
  description: "The governance actor that gates operations, enforces policy, and maintains the audit ledger.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorState: str(),
    policyVersion: str(),
    lastStateTransition: ts(),
    auditLedgerEntries: int(),
    isRoboticsEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkColonyHealthLogs = defineLink({
  apiName: "colonyHealthLogs",
  one: {
    object: objApiaryColony,
    metadata: {
      apiName: "colony",
      displayName: "colony",
      pluralDisplayName: "colony",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColonyHealthLog,
    metadata: {
      apiName: "healthLogs",
      displayName: "healthLogs",
      pluralDisplayName: "healthLogs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "colonyId",
});

export const linkRouteAssignedColony = defineLink({
  apiName: "routeAssignedColony",
  one: {
    object: objPollinationRoute,
    metadata: {
      apiName: "assignedColony",
      displayName: "assignedColony",
      pluralDisplayName: "assignedColony",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiaryColony,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkDiseaseConcernFlags = defineLink({
  apiName: "diseaseConcernFlags",
  one: {
    object: objApiaryColony,
    metadata: {
      apiName: "colonyViaDiseaseConcernFlags",
      displayName: "colonyViaDiseaseConcernFlags",
      pluralDisplayName: "colonyViaDiseaseConcernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiseaseConcernFlag,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "colonyId",
});

export const linkHarvestEvents = defineLink({
  apiName: "harvestEvents",
  one: {
    object: objApiaryColony,
    metadata: {
      apiName: "colonyViaHarvestEvents",
      displayName: "colonyViaHarvestEvents",
      pluralDisplayName: "colonyViaHarvestEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestCoordination,
    metadata: {
      apiName: "harvestEvents",
      displayName: "harvestEvents",
      pluralDisplayName: "harvestEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "colonyId",
});

export const linkGovernorOverseesColony = defineLink({
  apiName: "governorOverseesColony",
  one: {
    object: objApiaryOperationsGovernor,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiaryColony,
    metadata: {
      apiName: "overseenColonies",
      displayName: "overseenColonies",
      pluralDisplayName: "overseenColonies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionLogColonyHealth = defineCreateObjectAction({
  objectType: objColonyHealthLog,
  apiName: "log-colony-health",
  displayName: "Log Colony Health",
  description: "Record a new colony health observation from robot telemetry into the append-only log.",
  status: "active",
  parameterConfiguration: {
    logEntryId: reqStr(),
    observationType: reqStr(),
    sensorReading: reqDbl(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSchedulePollinationRoute = defineCreateObjectAction({
  objectType: objPollinationRoute,
  apiName: "schedule-pollination-route",
  displayName: "Schedule Pollination Route",
  description: "Create or update a pollination route assignment linking a colony to a target site.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeName: reqStr(),
    targetSiteAddress: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagDiseaseConcern = defineCreateObjectAction({
  objectType: objDiseaseConcernFlag,
  apiName: "flag-disease-concern",
  displayName: "Flag Disease Concern",
  description: "Raise a disease or pest concern flag on a colony, requiring governor review.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateHarvest = defineCreateObjectAction({
  objectType: objHarvestCoordination,
  apiName: "coordinate-harvest",
  displayName: "Coordinate Harvest",
  description: "Record a honey or wax harvest event and append it to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    harvestId: reqStr(),
    productType: reqStr(),
    quantityGrams: reqInt(),
    harvestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionGovernorState = defineCreateObjectAction({
  objectType: objApiaryOperationsGovernor,
  apiName: "transition-governor-state",
  displayName: "Transition Governor State",
  description: "Change the operational state of the apiary operations governor actor.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorState: reqStr(),
    policyVersion: reqStr(),
    lastStateTransition: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
