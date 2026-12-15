export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-cofog-04.5" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cofog-04-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.roadbridgeinspectionrobotics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCofog045" as const;
export const ONTOLOGY_DISPLAY_NAME = "Infrastructure Inspection Robotics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for an independent road and bridge inspection contractor where a robot performs pavement-defect and structural scans under propose-only coordination with auditable infrastructu" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/road-bridge-inspection-robotics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InfrastructureAsset": "entityId",
  "InspectionRecord": "entityId",
  "GovernanceDecision": "entityId",
  "InspectionOperation": "entityId",
  "InspectionPhase": "entityId",
  "RobotRegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-inspection-scan": {
    "objectType": "InspectionRecord",
    "primaryKey": "entityId"
  },
  "propose-structural-scan": {
    "objectType": "InspectionOperation",
    "primaryKey": "entityId"
  },
  "escalate-structural-concern": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "schedule-reinspection": {
    "objectType": "InspectionOperation",
    "primaryKey": "entityId"
  },
  "advance-inspection-phase": {
    "objectType": "InspectionPhase",
    "primaryKey": "entityId"
  },
  "register-robot-unit": {
    "objectType": "RobotRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
