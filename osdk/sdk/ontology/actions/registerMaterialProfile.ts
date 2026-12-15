import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMaterialProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    materialName: {
      displayName: 'MaterialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    readabilityScore: {
      displayName: 'ReadabilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shaderProfile: {
      displayName: 'ShaderProfile';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    textureCount: {
      displayName: 'TextureCount';
      multiplicity: false;
      nullable: false;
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
   * Registers or updates a material definition with readability scoring and shader profile binding.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialName: ActionParam.PrimitiveType<'string'>;

    readonly readabilityScore: ActionParam.PrimitiveType<'double'>;

    readonly shaderProfile?: ActionParam.PrimitiveType<'string'> | null;

    readonly textureCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers or updates a material definition with readability scoring and shader profile binding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMaterialProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMaterialProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers or updates a material definition with readability scoring and shader profile binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} materialName
 * @param {ActionParam.PrimitiveType<"double">} readabilityScore
 * @param {ActionParam.PrimitiveType<"string">} [shaderProfile]
 * @param {ActionParam.PrimitiveType<"integer">} textureCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMaterialProfile extends ActionDefinition<registerMaterialProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMaterialProfile';
    description: 'Registers or updates a material definition with readability scoring and shader profile binding.';
    displayName: 'Register Material Profile';
    modifiedEntities: {
      MaterialDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMaterialProfile.ParamsDefinition;
    rid: 'ri.action.register-material-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-material-profile';

    signatures: registerMaterialProfile.Signatures;
  };
  apiName: 'registerMaterialProfile';
  type: 'action';
  unsanitizedApiName: 'register-material-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMaterialProfile: registerMaterialProfile = {
  apiName: 'registerMaterialProfile',
  type: 'action',
  unsanitizedApiName: 'register-material-profile',
  osdkMetadata: $osdkMetadata,
};
