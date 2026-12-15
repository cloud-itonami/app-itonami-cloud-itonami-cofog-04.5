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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-cofog-04.5 under ADR-2608130100 and ADR-0093.",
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

export const objInfrastructureAsset = defineObject({
  apiName: "InfrastructureAsset",
  displayName: "Infrastructure Asset",
  pluralDisplayName: "Infrastructure Assets",
  description: "A road segment, bridge, or other civil-structure asset under inspection scope for the contractor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetCode: str(),
    assetType: str(),
    lengthMeters: dbl(),
    lastInspectionDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionRecord = defineObject({
  apiName: "InspectionRecord",
  displayName: "Inspection Record",
  pluralDisplayName: "Inspection Records",
  description: "An append-only audit-ledger entry capturing robot-sensed pavement-defect or structural-scan data for a single asset visit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scanTimestamp: ts(),
    defectCount: int(),
    severityScore: dbl(),
    robotId: str(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A propose-only decision record produced by the Infrastructure Inspection Governor after the advise-govern-decide pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    rationale: str(),
    confidenceScore: dbl(),
    decidedAt: ts(),
    requiresHumanApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionOperation = defineObject({
  apiName: "InspectionOperation",
  displayName: "Inspection Operation",
  pluralDisplayName: "Inspection Operations",
  description: "A propose-only operation proposal (log-inspection, structural-scan, escalate-structural-concern, or schedule-reinspection) submitted through the advisor-governor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    proposedAt: ts(),
    effectClass: str(),
    priorityRank: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionPhase = defineObject({
  apiName: "InspectionPhase",
  displayName: "Inspection Phase",
  pluralDisplayName: "Inspection Phases",
  description: "A named phase in the langgraph-clj StateGraph pipeline (intake, advise, govern, decide, commit, hold) tracking workflow progression.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    enteredAt: ts(),
    exitedAt: ts(),
    isTerminal: bool(),
    sequenceIndex: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotRegistryEntry = defineObject({
  apiName: "RobotRegistryEntry",
  displayName: "Robot Registry Entry",
  pluralDisplayName: "Robot Registry Entrys",
  description: "A registry record for an inspection robot unit, tracking capability profile, calibration state, and deployment assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotSerial: str(),
    calibrationDate: ts(),
    capabilityScore: dbl(),
    isDeployed: bool(),
    assignedRegion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssetHasInspectionRecords = defineLink({
  apiName: "assetHasInspectionRecords",
  one: {
    object: objInfrastructureAsset,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRecord,
    metadata: {
      apiName: "asset",
      displayName: "asset",
      pluralDisplayName: "asset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionRecordDroveGovernanceDecision = defineLink({
  apiName: "inspectionRecordDroveGovernanceDecision",
  one: {
    object: objInspectionRecord,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "inspectionRecord",
      displayName: "inspectionRecord",
      pluralDisplayName: "inspectionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionAuthorizesOperation = defineLink({
  apiName: "governanceDecisionAuthorizesOperation",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "authorizedOperations",
      displayName: "authorizedOperations",
      pluralDisplayName: "authorizedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionOperation,
    metadata: {
      apiName: "governanceDecision",
      displayName: "governanceDecision",
      pluralDisplayName: "governanceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationTraversesPhase = defineLink({
  apiName: "operationTraversesPhase",
  one: {
    object: objInspectionOperation,
    metadata: {
      apiName: "traversedPhases",
      displayName: "traversedPhases",
      pluralDisplayName: "traversedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionPhase,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotRegistryEntryPerformedScan = defineLink({
  apiName: "robotRegistryEntryPerformedScan",
  one: {
    object: objRobotRegistryEntry,
    metadata: {
      apiName: "performedRecords",
      displayName: "performedRecords",
      pluralDisplayName: "performedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRecord,
    metadata: {
      apiName: "robotRegistryEntry",
      displayName: "robotRegistryEntry",
      pluralDisplayName: "robotRegistryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogInspectionScan = defineCreateObjectAction({
  objectType: objInspectionRecord,
  apiName: "log-inspection-scan",
  displayName: "Log Inspection Scan",
  description: "Appends a new append-only audit-ledger entry recording robot-sensed pavement-defect or structural-scan data for an infrastructure asset.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scanTimestamp: reqTs(),
    defectCount: reqInt(),
    severityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeStructuralScan = defineCreateObjectAction({
  objectType: objInspectionOperation,
  apiName: "propose-structural-scan",
  displayName: "Propose Structural Scan",
  description: "Submits a propose-only structural-scan operation through the InspectionAdvisor for governor evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    proposedAt: reqTs(),
    effectClass: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateStructuralConcern = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "escalate-structural-concern",
  displayName: "Escalate Structural Concern",
  description: "Flags a governance decision for human-approval interrupt when the governor detects a structural safety concern above threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    rationale: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleReinspection = defineCreateObjectAction({
  objectType: objInspectionOperation,
  apiName: "schedule-reinspection",
  displayName: "Schedule Reinspection",
  description: "Proposes a follow-up reinspection operation for an infrastructure asset based on prior scan severity scores.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    proposedAt: reqTs(),
    effectClass: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceInspectionPhase = defineCreateObjectAction({
  objectType: objInspectionPhase,
  apiName: "advance-inspection-phase",
  displayName: "Advance Inspection Phase",
  description: "Transitions the langgraph-clj StateGraph workflow to the next phase (intake → advise → govern → decide → commit/hold).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    enteredAt: reqTs(),
    exitedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRobotUnit = defineCreateObjectAction({
  objectType: objRobotRegistryEntry,
  apiName: "register-robot-unit",
  displayName: "Register Robot Unit",
  description: "Adds a new inspection robot to the registry with capability profile, calibration state, and regional deployment assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotSerial: reqStr(),
    calibrationDate: reqTs(),
    capabilityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
