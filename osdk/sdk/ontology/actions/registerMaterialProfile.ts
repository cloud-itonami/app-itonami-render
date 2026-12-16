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
    baseColorB: {
      displayName: 'BaseColorB';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    baseColorG: {
      displayName: 'BaseColorG';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    baseColorR: {
      displayName: 'BaseColorR';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    materialName: {
      displayName: 'MaterialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    metallic: {
      displayName: 'Metallic';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    roughness: {
      displayName: 'Roughness';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Registers a new material profile with PBR parameters, readability constraints, and texture binding references.
   */
  export interface Params {
    readonly baseColorB?: ActionParam.PrimitiveType<'double'> | null;

    readonly baseColorG: ActionParam.PrimitiveType<'double'>;

    readonly baseColorR: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialName: ActionParam.PrimitiveType<'string'>;

    readonly metallic?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly roughness?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new material profile with PBR parameters, readability constraints, and texture binding references.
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
 * Registers a new material profile with PBR parameters, readability constraints, and texture binding references.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [baseColorB]
 * @param {ActionParam.PrimitiveType<"double">} baseColorG
 * @param {ActionParam.PrimitiveType<"double">} baseColorR
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialName
 * @param {ActionParam.PrimitiveType<"double">} [metallic]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [roughness]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMaterialProfile extends ActionDefinition<registerMaterialProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMaterialProfile';
    description: 'Registers a new material profile with PBR parameters, readability constraints, and texture binding references.';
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
