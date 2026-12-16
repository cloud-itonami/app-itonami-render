import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateQualityContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractVersion: {
      displayName: 'ContractVersion';
      multiplicity: false;
      nullable: false;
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
    maxDrawCalls: {
      displayName: 'MaxDrawCalls';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    minFrameRate: {
      displayName: 'MinFrameRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    minResolution: {
      displayName: 'MinResolution';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Evaluates a quality contract against current pipeline artifacts, computing the validation digest and determining admission status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxDrawCalls: ActionParam.PrimitiveType<'integer'>;

    readonly minFrameRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly minResolution: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates a quality contract against current pipeline artifacts, computing the validation digest and determining admission status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateQualityContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateQualityContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates a quality contract against current pipeline artifacts, computing the validation digest and determining admission status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} contractVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} maxDrawCalls
 * @param {ActionParam.PrimitiveType<"double">} [minFrameRate]
 * @param {ActionParam.PrimitiveType<"integer">} minResolution
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateQualityContract extends ActionDefinition<evaluateQualityContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateQualityContract';
    description: 'Evaluates a quality contract against current pipeline artifacts, computing the validation digest and determining admission status.';
    displayName: 'Evaluate Quality Contract';
    modifiedEntities: {
      QualityContract: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateQualityContract.ParamsDefinition;
    rid: 'ri.action.evaluate-quality-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-quality-contract';

    signatures: evaluateQualityContract.Signatures;
  };
  apiName: 'evaluateQualityContract';
  type: 'action';
  unsanitizedApiName: 'evaluate-quality-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateQualityContract: evaluateQualityContract = {
  apiName: 'evaluateQualityContract',
  type: 'action',
  unsanitizedApiName: 'evaluate-quality-contract',
  osdkMetadata: $osdkMetadata,
};
