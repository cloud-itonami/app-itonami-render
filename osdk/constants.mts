export const REPO_FULL_NAME = "cloud-itonami/app-itonami-render" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-render-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamirenderpipeline" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRender" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Render Pipeline Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kotoba-lang/render procedural 3D rendering pipeline covering terrain, vegetation, building, material, and quality subsystems." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-render-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RenderPipelineSpec": "entityId",
  "TerrainPatch": "entityId",
  "VegetationAsset": "entityId",
  "BuildingSilhouette": "entityId",
  "MaterialDefinition": "entityId",
  "QualityContract": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "bake-terrain-patch": {
    "objectType": "TerrainPatch",
    "primaryKey": "entityId"
  },
  "generate-vegetation-cluster": {
    "objectType": "VegetationAsset",
    "primaryKey": "entityId"
  },
  "evaluate-quality-contract": {
    "objectType": "QualityContract",
    "primaryKey": "entityId"
  },
  "register-material-profile": {
    "objectType": "MaterialDefinition",
    "primaryKey": "entityId"
  },
  "promote-building-silhouette": {
    "objectType": "BuildingSilhouette",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
