import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bakeTerrainPatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amplitude: {
      displayName: 'Amplitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    baseSegments: {
      displayName: 'BaseSegments';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    patchCoordinates: {
      displayName: 'PatchCoordinates';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patchSize: {
      displayName: 'PatchSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    seed: {
      displayName: 'Seed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    skirtDepth: {
      displayName: 'SkirtDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Bakes a deterministic heightfield terrain patch with canonical-grid LODs, analytic normals, continuous UVs, explicit bounds, and crack-hiding skirts using kotoba.render.terrain.
   */
  export interface Params {
    readonly amplitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly baseSegments: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly patchCoordinates: ActionParam.PrimitiveType<'string'>;

    readonly patchSize: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly seed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly skirtDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Bakes a deterministic heightfield terrain patch with canonical-grid LODs, analytic normals, continuous UVs, explicit bounds, and crack-hiding skirts using kotoba.render.terrain.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bakeTerrainPatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bakeTerrainPatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Bakes a deterministic heightfield terrain patch with canonical-grid LODs, analytic normals, continuous UVs, explicit bounds, and crack-hiding skirts using kotoba.render.terrain.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [amplitude]
 * @param {ActionParam.PrimitiveType<"integer">} baseSegments
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} patchCoordinates
 * @param {ActionParam.PrimitiveType<"integer">} patchSize
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [seed]
 * @param {ActionParam.PrimitiveType<"integer">} [skirtDepth]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface bakeTerrainPatch extends ActionDefinition<bakeTerrainPatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bakeTerrainPatch';
    description: 'Bakes a deterministic heightfield terrain patch with canonical-grid LODs, analytic normals, continuous UVs, explicit bounds, and crack-hiding skirts using kotoba.render.terrain.';
    displayName: 'Bake Terrain Patch';
    modifiedEntities: {
      TerrainPatch: {
        created: true;
        modified: false;
      };
    };
    parameters: bakeTerrainPatch.ParamsDefinition;
    rid: 'ri.action.bake-terrain-patch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'bake-terrain-patch';

    signatures: bakeTerrainPatch.Signatures;
  };
  apiName: 'bakeTerrainPatch';
  type: 'action';
  unsanitizedApiName: 'bake-terrain-patch';
  osdkMetadata: typeof $osdkMetadata;
}

export const bakeTerrainPatch: bakeTerrainPatch = {
  apiName: 'bakeTerrainPatch',
  type: 'action',
  unsanitizedApiName: 'bake-terrain-patch',
  osdkMetadata: $osdkMetadata,
};
