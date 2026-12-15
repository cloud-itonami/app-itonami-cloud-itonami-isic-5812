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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5812 under ADR-2608130100 and ADR-0093.",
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

export const objDirectoryListingRecord = defineObject({
  apiName: "DirectoryListingRecord",
  displayName: "Directory Listing Record",
  pluralDisplayName: "Directory Listing Records",
  description: "A registered and verified entry in a public directory, representing a business or entity listing managed by the publishing actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    listingId: str(),
    listingName: str(),
    categoryCode: str(),
    isVerified: bool(),
    registrationTimestamp: ts(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubscriberList = defineObject({
  apiName: "SubscriberList",
  displayName: "Subscriber List",
  pluralDisplayName: "Subscriber Lists",
  description: "A managed mailing-list subscriber roster that tracks opt-in status and distribution eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    listId: str(),
    listName: str(),
    subscriberCount: int(),
    isVerified: bool(),
    consentStatus: str(),
    createdTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationOperation = defineObject({
  apiName: "PublicationOperation",
  displayName: "Publication Operation",
  pluralDisplayName: "Publication Operations",
  description: "A scheduled publication operation that coordinates the release of directory or mailing-list content to distribution channels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationId: str(),
    operationType: str(),
    scheduledDate: ts(),
    status: str(),
    targetRecordId: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionCoordination = defineObject({
  apiName: "DistributionCoordination",
  displayName: "Distribution Coordination",
  pluralDisplayName: "Distribution Coordinations",
  description: "A coordination record that manages the routing and delivery logistics for published directory or mailing-list content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coordinationId: str(),
    channelType: str(),
    recipientCount: int(),
    deliveryStatus: str(),
    linkedOperationId: str(),
    dispatchedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrivacyConcernFlag = defineObject({
  apiName: "PrivacyConcernFlag",
  displayName: "Privacy Concern Flag",
  pluralDisplayName: "Privacy Concern Flags",
  description: "A flag raised by the publishing actor to indicate a potential data-privacy issue requiring governor review, without directly resolving compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagId: str(),
    concernType: str(),
    severity: str(),
    affectedRecordId: str(),
    isResolved: bool(),
    raisedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit record of a governor decision on a proposal, capturing the advise-govern-decide lifecycle outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    outcome: str(),
    proposalId: str(),
    advisorTrustScore: dbl(),
    governorChecksPassed: int(),
    decidedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingRecordHasPublication = defineLink({
  apiName: "listingRecordHasPublication",
  one: {
    object: objDirectoryListingRecord,
    metadata: {
      apiName: "publicationOperations",
      displayName: "publicationOperations",
      pluralDisplayName: "publicationOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationOperation,
    metadata: {
      apiName: "sourceListingRecord",
      displayName: "sourceListingRecord",
      pluralDisplayName: "sourceListingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubscriberListHasDistribution = defineLink({
  apiName: "subscriberListHasDistribution",
  one: {
    object: objSubscriberList,
    metadata: {
      apiName: "distributionCoordinations",
      displayName: "distributionCoordinations",
      pluralDisplayName: "distributionCoordinations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionCoordination,
    metadata: {
      apiName: "sourceSubscriberList",
      displayName: "sourceSubscriberList",
      pluralDisplayName: "sourceSubscriberList",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationOperationDrivesDistribution = defineLink({
  apiName: "publicationOperationDrivesDistribution",
  one: {
    object: objPublicationOperation,
    metadata: {
      apiName: "distributionCoordinations",
      displayName: "distributionCoordinations",
      pluralDisplayName: "distributionCoordinations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionCoordination,
    metadata: {
      apiName: "drivingPublicationOperation",
      displayName: "drivingPublicationOperation",
      pluralDisplayName: "drivingPublicationOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPrivacyConcernFlagsRecord = defineLink({
  apiName: "privacyConcernFlagsRecord",
  one: {
    object: objDirectoryListingRecord,
    metadata: {
      apiName: "privacyConcernFlags",
      displayName: "privacyConcernFlags",
      pluralDisplayName: "privacyConcernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrivacyConcernFlag,
    metadata: {
      apiName: "flaggedRecord",
      displayName: "flaggedRecord",
      pluralDisplayName: "flaggedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionResolvesProposal = defineLink({
  apiName: "governorDecisionResolvesProposal",
  one: {
    object: objPublicationOperation,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "resolvedProposal",
      displayName: "resolvedProposal",
      pluralDisplayName: "resolvedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogListingRecord = defineCreateObjectAction({
  objectType: objDirectoryListingRecord,
  apiName: "log-listing-record",
  displayName: "Log Directory Listing Record",
  description: "Log a new directory listing record into the store for governor verification. Only available in Phase 1+ and requires approval gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    listingId: reqStr(),
    listingName: reqStr(),
    categoryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSchedulePublicationOperation = defineCreateObjectAction({
  objectType: objPublicationOperation,
  apiName: "schedule-publication-operation",
  displayName: "Schedule Publication Operation",
  description: "Propose a new publication operation for a verified listing record or subscriber list. Requires listing verification and propose-only effect.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateDistribution = defineCreateObjectAction({
  objectType: objDistributionCoordination,
  apiName: "coordinate-distribution",
  displayName: "Coordinate Distribution",
  description: "Propose distribution coordination for an approved publication operation to a specified channel. Available in Phase 2+ with approval gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    coordinationId: reqStr(),
    channelType: reqStr(),
    recipientCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagPrivacyConcern = defineCreateObjectAction({
  objectType: objPrivacyConcernFlag,
  apiName: "flag-privacy-concern",
  displayName: "Flag Privacy Concern",
  description: "Raise a privacy concern flag on a directory listing record or subscriber list for governor review. Does not directly resolve compliance decisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Record the governor's decision (commit, hold, or escalate) on a proposed publication operation after completing all three hard checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    outcome: reqStr(),
    proposalId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
