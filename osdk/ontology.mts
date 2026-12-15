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
  description: "Common governed interface for cloud-itonami/app-itonami-render under ADR-2608130100 and ADR-0093.",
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

export const objRenderPipelineSpec = defineObject({
  apiName: "RenderPipelineSpec",
  displayName: "Pipeline Specification",
  pluralDisplayName: "Pipeline Specifications",
  description: "A declarative specification governing a render pipeline stage, sourced from resources/kotoba/render/pipeline_specs.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specName: str(),
    stageOrder: int(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTerrainPatch = defineObject({
  apiName: "TerrainPatch",
  displayName: "Terrain Patch",
  pluralDisplayName: "Terrain Patchs",
  description: "A deterministic heightfield terrain patch with canonical-grid LODs, analytic normals, UVs, and crack-hiding skirts.",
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
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVegetationAsset = defineObject({
  apiName: "VegetationAsset",
  displayName: "Vegetation Asset",
  pluralDisplayName: "Vegetation Assets",
  description: "A procedurally generated vegetation mesh (broadleaf, conifer, or shrub) with screen-space LODs and WebGPU registration data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    species: str(),
    lodHigh: int(),
    lodLow: int(),
    clusterDensity: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildingSilhouette = defineObject({
  apiName: "BuildingSilhouette",
  displayName: "Building Silhouette",
  pluralDisplayName: "Building Silhouettes",
  description: "A deterministically generated building mesh (stepped-tower or industrial-block) with screen-space LOD forms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    archetype: str(),
    lodCount: int(),
    footprintArea: dbl(),
    heightUnits: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialDefinition = defineObject({
  apiName: "MaterialDefinition",
  displayName: "Material Definition",
  pluralDisplayName: "Material Definitions",
  description: "A material specification with readability constraints, texture references, and shader configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    readabilityScore: dbl(),
    textureCount: int(),
    shaderProfile: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityContract = defineObject({
  apiName: "QualityContract",
  displayName: "Quality Contract",
  pluralDisplayName: "Quality Contracts",
  description: "A shared render quality contract (ADR-0002) defining acceptance criteria for pipeline outputs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractVersion: str(),
    minFrameRate: dbl(),
    maxDrawCalls: int(),
    isEnforced: bool(),
    lastEvaluated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPipelineContainsStage = defineLink({
  apiName: "pipelineContainsStage",
  one: {
    object: objRenderPipelineSpec,
    metadata: {
      apiName: "stages",
      displayName: "stages",
      pluralDisplayName: "stages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTerrainPatch,
    metadata: {
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTerrainSupportsVegetation = defineLink({
  apiName: "terrainSupportsVegetation",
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

export const linkTerrainHostsBuilding = defineLink({
  apiName: "terrainHostsBuilding",
  one: {
    object: objTerrainPatch,
    metadata: {
      apiName: "buildings",
      displayName: "buildings",
      pluralDisplayName: "buildings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildingSilhouette,
    metadata: {
      apiName: "terrainPatch",
      displayName: "terrainPatch",
      pluralDisplayName: "terrainPatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildingUsesMaterial = defineLink({
  apiName: "buildingUsesMaterial",
  one: {
    object: objBuildingSilhouette,
    metadata: {
      apiName: "materials",
      displayName: "materials",
      pluralDisplayName: "materials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialDefinition,
    metadata: {
      apiName: "building",
      displayName: "building",
      pluralDisplayName: "building",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineGovernedByQuality = defineLink({
  apiName: "pipelineGovernedByQuality",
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
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionBakeTerrainPatch = defineCreateObjectAction({
  objectType: objTerrainPatch,
  apiName: "bake-terrain-patch",
  displayName: "Bake Terrain Patch",
  description: "Bakes a deterministic heightfield patch with high/medium/low LODs, analytic normals, and crack-hiding skirts.",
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

export const actionGenerateVegetationCluster = defineCreateObjectAction({
  objectType: objVegetationAsset,
  apiName: "generate-vegetation-cluster",
  displayName: "Generate Vegetation Cluster",
  description: "Generates a deterministic vegetation mesh with screen-space LODs and registers it for WebGPU.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    species: reqStr(),
    lodHigh: reqInt(),
    lodLow: reqInt(),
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
  description: "Runs the shared render quality contract checks against current pipeline outputs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractVersion: reqStr(),
    minFrameRate: reqDbl(),
    maxDrawCalls: reqInt(),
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
  description: "Registers or updates a material definition with readability scoring and shader profile binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialName: reqStr(),
    readabilityScore: reqDbl(),
    textureCount: reqInt(),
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
  description: "Promotes a building silhouette from draft to active render inclusion with LOD validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    archetype: reqStr(),
    lodCount: reqInt(),
    footprintArea: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
