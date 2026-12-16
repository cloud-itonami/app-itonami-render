<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-render — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-render-v1`
- **Display Name**: Itonami Render Pipeline Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `renderPipelineOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `renderPipelineOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TerrainPatch` (PK: `entityId`) — A deterministic heightfield terrain patch with canonical-grid LODs, analytic normals, continuous UVs, explicit bounds, and crack-hiding skirts.
- `BuildingSilhouette` (PK: `entityId`) — A deterministic stepped-tower or industrial-block building mesh with high, medium, and low screen-space LOD forms.
- `VegetationAsset` (PK: `entityId`) — A deterministic procedural vegetation mesh (broadleaf, conifer, or shrub) with high/low screen-space LODs and explicit bounds.
- `MaterialDefinition` (PK: `entityId`) — A registered material profile with PBR parameters, readability constraints, and texture binding references.
- `QualityContract` (PK: `entityId`) — A shared render quality contract (ADR-0002) defining admission criteria and validation gates for pipeline artifacts.
- `RenderPipelineSpec` (PK: `entityId`) — A declarative pipeline specification from resources/kotoba/render/pipeline_specs.edn governing stage ordering, sampling, and post-processing.
