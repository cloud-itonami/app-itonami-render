export const REPO_FULL_NAME = "cloud-itonami/app-itonami-render" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-render-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.renderpipelineontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRender" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Render Pipeline Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the kotoba-lang/render pipeline covering terrain patches, building silhouettes, vegetation assets, material definitions, quality contracts, and render pipeline specifications." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "renderPipelineOntologyToRepositoryAnchor",
    "fromObject": "TerrainPatch",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "renderPipelineOntologyToCanonicalParent",
    "fromObject": "TerrainPatch",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/render-pipeline-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TerrainPatch": "entityId",
  "BuildingSilhouette": "entityId",
  "VegetationAsset": "entityId",
  "MaterialDefinition": "entityId",
  "QualityContract": "entityId",
  "RenderPipelineSpec": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "bake-terrain-patch": {
    "objectType": "TerrainPatch",
    "primaryKey": "entityId"
  },
  "promote-building-silhouette": {
    "objectType": "BuildingSilhouette",
    "primaryKey": "entityId"
  },
  "generate-vegetation-cluster": {
    "objectType": "VegetationAsset",
    "primaryKey": "entityId"
  },
  "register-material-profile": {
    "objectType": "MaterialDefinition",
    "primaryKey": "entityId"
  },
  "evaluate-quality-contract": {
    "objectType": "QualityContract",
    "primaryKey": "entityId"
  },
  "activate-render-pipeline-spec": {
    "objectType": "RenderPipelineSpec",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
