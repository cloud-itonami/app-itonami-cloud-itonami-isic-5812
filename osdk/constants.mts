export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5812" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-581-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.directorymailinglistpublishing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5812" as const;
export const ONTOLOGY_DISPLAY_NAME = "Directory & Mailing List Publishing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.4 class 5812 directory and mailing-list publishing operations, enforcing proposal-only actor scope with hard governor checks on listing verification, effect restriction," as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/directory-mailing-list-publishing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DirectoryListingRecord": "entityId",
  "SubscriberList": "entityId",
  "PublicationOperation": "entityId",
  "DistributionCoordination": "entityId",
  "PrivacyConcernFlag": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-listing-record": {
    "objectType": "DirectoryListingRecord",
    "primaryKey": "entityId"
  },
  "schedule-publication-operation": {
    "objectType": "PublicationOperation",
    "primaryKey": "entityId"
  },
  "coordinate-distribution": {
    "objectType": "DistributionCoordination",
    "primaryKey": "entityId"
  },
  "flag-privacy-concern": {
    "objectType": "PrivacyConcernFlag",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
