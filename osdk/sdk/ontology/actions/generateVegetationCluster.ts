import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateVegetationCluster {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clusterDensity: {
      displayName: 'ClusterDensity';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lodHigh: {
      displayName: 'LodHigh';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lodLow: {
      displayName: 'LodLow';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    species: {
      displayName: 'Species';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Generates a deterministic vegetation mesh with screen-space LODs and registers it for WebGPU.
   */
  export interface Params {
    readonly clusterDensity?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lodHigh: ActionParam.PrimitiveType<'integer'>;

    readonly lodLow: ActionParam.PrimitiveType<'integer'>;

    readonly species: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a deterministic vegetation mesh with screen-space LODs and registers it for WebGPU.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateVegetationCluster.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateVegetationCluster.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a deterministic vegetation mesh with screen-space LODs and registers it for WebGPU.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [clusterDensity]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} lodHigh
 * @param {ActionParam.PrimitiveType<"integer">} lodLow
 * @param {ActionParam.PrimitiveType<"string">} species
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateVegetationCluster extends ActionDefinition<generateVegetationCluster.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateVegetationCluster';
    description: 'Generates a deterministic vegetation mesh with screen-space LODs and registers it for WebGPU.';
    displayName: 'Generate Vegetation Cluster';
    modifiedEntities: {
      VegetationAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: generateVegetationCluster.ParamsDefinition;
    rid: 'ri.action.generate-vegetation-cluster';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-vegetation-cluster';

    signatures: generateVegetationCluster.Signatures;
  };
  apiName: 'generateVegetationCluster';
  type: 'action';
  unsanitizedApiName: 'generate-vegetation-cluster';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateVegetationCluster: generateVegetationCluster = {
  apiName: 'generateVegetationCluster',
  type: 'action',
  unsanitizedApiName: 'generate-vegetation-cluster',
  osdkMetadata: $osdkMetadata,
};
