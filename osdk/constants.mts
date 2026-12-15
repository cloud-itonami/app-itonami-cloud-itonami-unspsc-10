export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-unspsc-10" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-unspsc-1-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.apiarypollinationoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiUnspsc10" as const;
export const ONTOLOGY_DISPLAY_NAME = "Urban Apiary & Pollinator Services Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for an independent urban apiary operator managing colony health, pollination-route scheduling, disease concerns, and harvest coordination under append-only audit." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/apiary-pollination-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ApiaryColony": "colonyId",
  "PollinationRoute": "routeId",
  "ColonyHealthLog": "logEntryId",
  "DiseaseConcernFlag": "flagId",
  "HarvestCoordination": "harvestId",
  "ApiaryOperationsGovernor": "governorId"
} as const;
export const ACTION_BINDINGS = {
  "log-colony-health": {
    "objectType": "ColonyHealthLog",
    "primaryKey": "logEntryId"
  },
  "schedule-pollination-route": {
    "objectType": "PollinationRoute",
    "primaryKey": "routeId"
  },
  "flag-disease-concern": {
    "objectType": "DiseaseConcernFlag",
    "primaryKey": "flagId"
  },
  "coordinate-harvest": {
    "objectType": "HarvestCoordination",
    "primaryKey": "harvestId"
  },
  "transition-governor-state": {
    "objectType": "ApiaryOperationsGovernor",
    "primaryKey": "governorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
