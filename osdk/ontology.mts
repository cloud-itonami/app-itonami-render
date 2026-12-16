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

export const objTerrainPatch = defineObject({
  apiName: "TerrainPatch",
  displayName: "Terrain Patch",
  pluralDisplayName: "Terrain Patchs",
  description: "A deterministic heightfield terrain patch with canonical-grid LODs, analytic normals, continuous UVs, explicit bounds, and crack-hiding skirts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patchCoordinates: str(),
    patchSize: int(),
    baseSegments: int(),
    amplitude: dbl(),
    seed: int(),
    skirtDepth: int(),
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

export const objBuildingSilhouette = defineObject({
  apiName: "BuildingSilhouette",
  displayName: "Building Silhouette",
  pluralDisplayName: "Building Silhouettes",
  description: "A deterministic stepped-tower or industrial-block building mesh with high, medium, and low screen-space LOD forms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    silhouetteType: str(),
    footprintWidth: dbl(),
    footprintDepth: dbl(),
    totalHeight: dbl(),
    floorCount: int(),
    lodHigh: int(),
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

export const objVegetationAsset = defineObject({
  apiName: "VegetationAsset",
  displayName: "Vegetation Asset",
  pluralDisplayName: "Vegetation Assets",
  description: "A deterministic procedural vegetation mesh (broadleaf, conifer, or shrub) with high/low screen-space LODs and explicit bounds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    species: str(),
    clusterDensity: dbl(),
    minHeight: dbl(),
    maxHeight: dbl(),
    lodHigh: int(),
    lodLow: int(),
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

export const objMaterialDefinition = defineObject({
  apiName: "MaterialDefinition",
  displayName: "Material Definition",
  pluralDisplayName: "Material Definitions",
  description: "A registered material profile with PBR parameters, readability constraints, and texture binding references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    baseColorR: dbl(),
    baseColorG: dbl(),
    baseColorB: dbl(),
    roughness: dbl(),
    metallic: dbl(),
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

export const objQualityContract = defineObject({
  apiName: "QualityContract",
  displayName: "Quality Contract",
  pluralDisplayName: "Quality Contracts",
  description: "A shared render quality contract (ADR-0002) defining admission criteria and validation gates for pipeline artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractVersion: str(),
    minResolution: int(),
    maxDrawCalls: int(),
    minFrameRate: dbl(),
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

export const objRenderPipelineSpec = defineObject({
  apiName: "RenderPipelineSpec",
  displayName: "Render Pipeline Spec",
  pluralDisplayName: "Render Pipeline Specs",
  description: "A declarative pipeline specification from resources/kotoba/render/pipeline_specs.edn governing stage ordering, sampling, and post-processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specName: str(),
    stageOrder: str(),
    samplingStrategy: str(),
    postProcessChain: str(),
    worldPreset: str(),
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

export const linkTerrainPatchContainsVegetation = defineLink({
  apiName: "terrainPatchContainsVegetation",
  one: {
    object: objTerrainPatch,
    metadata: {
      apiName: "vegetationAssets",
      displayName: "vegetationAssets",
      pluralDisplayName: "vegetationAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVegetationAsset,
    metadata: {
      apiName: "terrainPatch",
      displayName: "terrainPatch",
      pluralDisplayName: "terrainPatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildingSilhouetteUsesMaterial = defineLink({
  apiName: "buildingSilhouetteUsesMaterial",
  one: {
    object: objBuildingSilhouette,
    metadata: {
      apiName: "materialDefinitions",
      displayName: "materialDefinitions",
      pluralDisplayName: "materialDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialDefinition,
    metadata: {
      apiName: "buildingSilhouette",
      displayName: "buildingSilhouette",
      pluralDisplayName: "buildingSilhouette",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRenderPipelineSpecGovernsQuality = defineLink({
  apiName: "renderPipelineSpecGovernsQuality",
  one: {
    object: objRenderPipelineSpec,
    metadata: {
      apiName: "qualityContracts",
      displayName: "qualityContracts",
      pluralDisplayName: "qualityContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityContract,
    metadata: {
      apiName: "renderPipelineSpec",
      displayName: "renderPipelineSpec",
      pluralDisplayName: "renderPipelineSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRenderPipelineSpecIncludesTerrain = defineLink({
  apiName: "renderPipelineSpecIncludesTerrain",
  one: {
    object: objRenderPipelineSpec,
    metadata: {
      apiName: "terrainPatches",
      displayName: "terrainPatches",
      pluralDisplayName: "terrainPatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTerrainPatch,
    metadata: {
      apiName: "renderPipelineSpec",
      displayName: "renderPipelineSpec",
      pluralDisplayName: "renderPipelineSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVegetationAssetConstrainedByQuality = defineLink({
  apiName: "vegetationAssetConstrainedByQuality",
  one: {
    object: objVegetationAsset,
    metadata: {
      apiName: "qualityContracts",
      displayName: "qualityContracts",
      pluralDisplayName: "qualityContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityContract,
    metadata: {
      apiName: "vegetationAsset",
      displayName: "vegetationAsset",
      pluralDisplayName: "vegetationAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "renderPipelineOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "renderPipelineOntologyGovernedRecords",
      displayName: "renderPipelineOntologyGovernedRecords",
      pluralDisplayName: "renderPipelineOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTerrainPatch,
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
  apiName: "renderPipelineOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "renderPipelineOntologyDomainItems",
      displayName: "renderPipelineOntologyDomainItems",
      pluralDisplayName: "renderPipelineOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTerrainPatch,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionBakeTerrainPatch = defineCreateObjectAction({
  objectType: objTerrainPatch,
  apiName: "bake-terrain-patch",
  displayName: "Bake Terrain Patch",
  description: "Bakes a deterministic heightfield terrain patch with canonical-grid LODs, analytic normals, continuous UVs, explicit bounds, and crack-hiding skirts using kotoba.render.terrain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patchCoordinates: reqStr(),
    patchSize: reqInt(),
    baseSegments: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteBuildingSilhouette = defineCreateObjectAction({
  objectType: objBuildingSilhouette,
  apiName: "promote-building-silhouette",
  displayName: "Promote Building Silhouette",
  description: "Promotes a building silhouette from draft status to production-ready, validating LOD consistency and material binding integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    silhouetteType: reqStr(),
    footprintWidth: reqDbl(),
    footprintDepth: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateVegetationCluster = defineCreateObjectAction({
  objectType: objVegetationAsset,
  apiName: "generate-vegetation-cluster",
  displayName: "Generate Vegetation Cluster",
  description: "Generates a deterministic vegetation cluster mesh with high/low screen-space LODs, explicit bounds, and WebGPU mesh registration data using kotoba.render.vegetation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    species: reqStr(),
    clusterDensity: reqDbl(),
    minHeight: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMaterialProfile = defineCreateObjectAction({
  objectType: objMaterialDefinition,
  apiName: "register-material-profile",
  displayName: "Register Material Profile",
  description: "Registers a new material profile with PBR parameters, readability constraints, and texture binding references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialName: reqStr(),
    baseColorR: reqDbl(),
    baseColorG: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateQualityContract = defineCreateObjectAction({
  objectType: objQualityContract,
  apiName: "evaluate-quality-contract",
  displayName: "Evaluate Quality Contract",
  description: "Evaluates a quality contract against current pipeline artifacts, computing the validation digest and determining admission status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractVersion: reqStr(),
    minResolution: reqInt(),
    maxDrawCalls: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRenderPipelineSpec = defineCreateObjectAction({
  objectType: objRenderPipelineSpec,
  apiName: "activate-render-pipeline-spec",
  displayName: "Activate Render Pipeline Spec",
  description: "Activates a render pipeline specification, validating stage ordering, sampling strategy, and post-processing chain against the governing quality contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specName: reqStr(),
    stageOrder: reqStr(),
    samplingStrategy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
