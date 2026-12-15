export const REPO_FULL_NAME = "cloud-itonami/app-itonami-syosetsuka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-syosetsuka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.syosetsukaaiwebnovel" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSyosetsuka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Syosetsuka AI Web Novel Platform" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the AI-generated web novel supply-side platform where author personas, serialized works, and chapters are deterministically scaffolded and graph-verified." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/syosetsuka-ai-web-novel-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Sakusha": "entityId",
  "Sakuhin": "entityId",
  "Wa": "entityId",
  "KotobaGraph": "entityId",
  "KakushuStore": "entityId",
  "KakushuServer": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-sakusha-persona": {
    "objectType": "Sakusha",
    "primaryKey": "entityId"
  },
  "scaffold-sakuhin": {
    "objectType": "Sakuhin",
    "primaryKey": "entityId"
  },
  "generate-wa-chapter": {
    "objectType": "Wa",
    "primaryKey": "entityId"
  },
  "verify-wa-integrity": {
    "objectType": "Wa",
    "primaryKey": "entityId"
  },
  "register-kakushu-graph": {
    "objectType": "KotobaGraph",
    "primaryKey": "entityId"
  },
  "archive-kakushu-record": {
    "objectType": "KakushuStore",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
