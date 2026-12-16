import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSakusha = defineObject({
  apiName: "Sakusha",
  displayName: "Author Persona",
  pluralDisplayName: "Author Personas",
  description: "An AI-generated author persona that defines the voice, genre, and stylistic constraints for novel generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaName: str(),
    genrePreference: str(),
    writingStyleSeed: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSakuhin = defineObject({
  apiName: "Sakuhin",
  displayName: "Serialized Work",
  pluralDisplayName: "Serialized Works",
  description: "A serialized web novel work composed of multiple chapters, owned by an author persona.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    synopsis: str(),
    chapterCount: int(),
    isSerialized: bool(),
    lastPublishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWa = defineObject({
  apiName: "Wa",
  displayName: "Chapter",
  pluralDisplayName: "Chapters",
  description: "A single chapter of a serialized work, generated by the AI pipeline and subject to integrity verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chapterNumber: int(),
    wordCount: int(),
    integrityDigest: str(),
    isVerified: bool(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKakushuServer = defineObject({
  apiName: "KakushuServer",
  displayName: "Kakushu Graph Server",
  pluralDisplayName: "Kakushu Graph Servers",
  description: "The Clojure graph server instance that orchestrates Kotoba graph resolution and XRPC endpoints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serverName: str(),
    graphCount: int(),
    isHealthy: bool(),
    lastHealthCheckAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKakushuStore = defineObject({
  apiName: "KakushuStore",
  displayName: "Kakushu Store",
  pluralDisplayName: "Kakushu Stores",
  description: "A persistent store backing the Kakushu graph server, holding graph definitions and verification records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeName: str(),
    recordCount: int(),
    isArchived: bool(),
    archivedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaGraph = defineObject({
  apiName: "KotobaGraph",
  displayName: "Kotoba Graph",
  pluralDisplayName: "Kotoba Graphs",
  description: "A Kotoba S-form graph definition registered in the Kakushu graph server for deterministic resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphName: str(),
    graphType: str(),
    nodeCount: int(),
    isRegistered: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSakushaOwnsSakuhin = defineLink({
  apiName: "sakushaOwnsSakuhin",
  one: {
    object: objSakusha,
    metadata: {
      apiName: "ownedWorks",
      displayName: "ownedWorks",
      pluralDisplayName: "ownedWorks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakuhin,
    metadata: {
      apiName: "authorPersona",
      displayName: "authorPersona",
      pluralDisplayName: "authorPersona",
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

export const linkKakushuServerHostsStore = defineLink({
  apiName: "kakushuServerHostsStore",
  one: {
    object: objKakushuServer,
    metadata: {
      apiName: "backingStores",
      displayName: "backingStores",
      pluralDisplayName: "backingStores",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKakushuStore,
    metadata: {
      apiName: "hostingServer",
      displayName: "hostingServer",
      pluralDisplayName: "hostingServer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKakushuStoreRegistersGraph = defineLink({
  apiName: "kakushuStoreRegistersGraph",
  one: {
    object: objKakushuStore,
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
      apiName: "backingStore",
      displayName: "backingStore",
      pluralDisplayName: "backingStore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKakushuServerServesGraph = defineLink({
  apiName: "kakushuServerServesGraph",
  one: {
    object: objKakushuServer,
    metadata: {
      apiName: "servedGraphs",
      displayName: "servedGraphs",
      pluralDisplayName: "servedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaGraph,
    metadata: {
      apiName: "servingServer",
      displayName: "servingServer",
      pluralDisplayName: "servingServer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "syosetsukaAiWebNovelToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "syosetsukaAiWebNovelGovernedRecords",
      displayName: "syosetsukaAiWebNovelGovernedRecords",
      pluralDisplayName: "syosetsukaAiWebNovelGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakusha,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "syosetsukaAiWebNovelToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "syosetsukaAiWebNovelDomainItems",
      displayName: "syosetsukaAiWebNovelDomainItems",
      pluralDisplayName: "syosetsukaAiWebNovelDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSakusha,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateSakushaPersona = defineCreateObjectAction({
  objectType: objSakusha,
  apiName: "create-sakusha-persona",
  displayName: "Create Author Persona",
  description: "Registers a new AI author persona with genre preference and deterministic writing style seed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    personaName: reqStr(),
    genrePreference: reqStr(),
    writingStyleSeed: reqStr(),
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
  description: "Creates a new serialized work skeleton linked to an author persona, ready for chapter generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    synopsis: reqStr(),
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
  description: "Triggers AI generation of a new chapter for a serialized work, computing the integrity digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    wordCount: reqInt(),
    integrityDigest: reqStr(),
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
  description: "Runs SHA-256 digest verification on a chapter to confirm content integrity and mark it as verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    wordCount: reqInt(),
    integrityDigest: reqStr(),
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
  description: "Registers a Kotoba S-form graph definition into the Kakushu store for deterministic graph resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphName: reqStr(),
    graphType: reqStr(),
    nodeCount: reqInt(),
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
  displayName: "Archive Kakushu Record",
  description: "Archives a Kakushu store, freezing its record set and marking it as no longer active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storeName: reqStr(),
    recordCount: reqInt(),
    isArchived: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
