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
  description: "Common governed interface for cloud-itonami/app-itonami-syosetsuka under ADR-2608130100 and ADR-0093.",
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

export const objSakusha = defineObject({
  apiName: "Sakusha",
  displayName: "Author Persona",
  pluralDisplayName: "Author Personas",
  description: "An AI-generated author persona that defines the creative voice and style parameters for serialized fiction production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    penName: str(),
    styleSeed: str(),
    generationCount: int(),
    isActive: bool(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSakuhin = defineObject({
  apiName: "Sakuhin",
  displayName: "Serialized Work",
  pluralDisplayName: "Serialized Works",
  description: "A serialized web novel work produced by an AI author persona, containing one or more chapters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    genreCode: str(),
    chapterCount: int(),
    wordCountTotal: int(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWa = defineObject({
  apiName: "Wa",
  displayName: "Chapter",
  pluralDisplayName: "Chapters",
  description: "A single chapter of a serialized work, generated through the deterministic graph pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chapterNumber: int(),
    wordCount: int(),
    graphHash: str(),
    isVerified: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaGraph = defineObject({
  apiName: "KotobaGraph",
  displayName: "Kotoba Graph Definition",
  pluralDisplayName: "Kotoba Graph Definitions",
  description: "A graph definition in the Kotoba DSL used by the syosetsuka server to orchestrate deterministic content generation pipelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphName: str(),
    nodeCount: int(),
    edgeCount: int(),
    isDeterministic: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKakushuStore = defineObject({
  apiName: "KakushuStore",
  displayName: "Kakushu Store Record",
  pluralDisplayName: "Kakushu Store Records",
  description: "A record in the Kakushu (CACAO) store that tracks the state and provenance of generated content artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeKey: str(),
    payloadSizeBytes: int(),
    checksum: str(),
    isArchived: bool(),
    storedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKakushuServer = defineObject({
  apiName: "KakushuServer",
  displayName: "Kakushu Server Instance",
  pluralDisplayName: "Kakushu Server Instances",
  description: "A running instance of the syosetsuka graph server (http-kit + reitit) that serves the 13 registered graphs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostname: str(),
    port: int(),
    registeredGraphCount: int(),
    isHealthy: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSakushaProducesSakuhin = defineLink({
  apiName: "sakushaProducesSakuhin",
  one: {
    object: objSakusha,
    metadata: {
      apiName: "producedWorks",
      displayName: "producedWorks",
      pluralDisplayName: "producedWorks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakuhin,
    metadata: {
      apiName: "producingAuthor",
      displayName: "producingAuthor",
      pluralDisplayName: "producingAuthor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSakuhinContainsWa = defineLink({
  apiName: "sakuhinContainsWa",
  one: {
    object: objSakuhin,
    metadata: {
      apiName: "chapters",
      displayName: "chapters",
      pluralDisplayName: "chapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWa,
    metadata: {
      apiName: "parentWork",
      displayName: "parentWork",
      pluralDisplayName: "parentWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWaGeneratedByGraph = defineLink({
  apiName: "waGeneratedByGraph",
  one: {
    object: objWa,
    metadata: {
      apiName: "generatingGraphs",
      displayName: "generatingGraphs",
      pluralDisplayName: "generatingGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaGraph,
    metadata: {
      apiName: "generatedChapter",
      displayName: "generatedChapter",
      pluralDisplayName: "generatedChapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWaStoredInKakushu = defineLink({
  apiName: "waStoredInKakushu",
  one: {
    object: objWa,
    metadata: {
      apiName: "storeRecords",
      displayName: "storeRecords",
      pluralDisplayName: "storeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKakushuStore,
    metadata: {
      apiName: "storedChapter",
      displayName: "storedChapter",
      pluralDisplayName: "storedChapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKakushuServerRegistersGraph = defineLink({
  apiName: "kakushuServerRegistersGraph",
  one: {
    object: objKakushuServer,
    metadata: {
      apiName: "registeredGraphs",
      displayName: "registeredGraphs",
      pluralDisplayName: "registeredGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaGraph,
    metadata: {
      apiName: "hostingServer",
      displayName: "hostingServer",
      pluralDisplayName: "hostingServer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateSakushaPersona = defineCreateObjectAction({
  objectType: objSakusha,
  apiName: "create-sakusha-persona",
  displayName: "Create Author Persona",
  description: "Registers a new AI author persona with a deterministic style seed for content generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    penName: reqStr(),
    styleSeed: reqStr(),
    generationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScaffoldSakuhin = defineCreateObjectAction({
  objectType: objSakuhin,
  apiName: "scaffold-sakuhin",
  displayName: "Scaffold Serialized Work",
  description: "Creates a new serialized work record linked to an author persona and initializes the chapter pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    genreCode: reqStr(),
    chapterCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateWaChapter = defineCreateObjectAction({
  objectType: objWa,
  apiName: "generate-wa-chapter",
  displayName: "Generate Chapter",
  description: "Triggers deterministic chapter generation through the Kotoba graph pipeline and records the graph hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    wordCount: reqInt(),
    graphHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyWaIntegrity = defineCreateObjectAction({
  objectType: objWa,
  apiName: "verify-wa-integrity",
  displayName: "Verify Chapter Integrity",
  description: "Runs verify_store validation against a generated chapter to confirm deterministic reproducibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    wordCount: reqInt(),
    graphHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKakushuGraph = defineCreateObjectAction({
  objectType: objKotobaGraph,
  apiName: "register-kakushu-graph",
  displayName: "Register Kotoba Graph",
  description: "Registers a new graph definition in the syosetsuka registry for server-side orchestration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphName: reqStr(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveKakushuRecord = defineCreateObjectAction({
  objectType: objKakushuStore,
  apiName: "archive-kakushu-record",
  displayName: "Archive Store Record",
  description: "Marks a Kakushu store record as archived after its associated chapter has been published.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storeKey: reqStr(),
    payloadSizeBytes: reqInt(),
    checksum: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
