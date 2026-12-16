import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createSakushaPersona {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    genrePreference: {
      displayName: 'GenrePreference';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    personaName: {
      displayName: 'PersonaName';
      multiplicity: false;
      nullable: false;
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
    writingStyleSeed: {
      displayName: 'WritingStyleSeed';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new AI author persona with genre preference and deterministic writing style seed.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly genrePreference: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly personaName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly writingStyleSeed: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new AI author persona with genre preference and deterministic writing style seed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createSakushaPersona.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createSakushaPersona.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new AI author persona with genre preference and deterministic writing style seed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} genrePreference
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} personaName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} writingStyleSeed
 */
export interface createSakushaPersona extends ActionDefinition<createSakushaPersona.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createSakushaPersona';
    description: 'Registers a new AI author persona with genre preference and deterministic writing style seed.';
    displayName: 'Create Author Persona';
    modifiedEntities: {
      Sakusha: {
        created: true;
        modified: false;
      };
    };
    parameters: createSakushaPersona.ParamsDefinition;
    rid: 'ri.action.create-sakusha-persona';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-sakusha-persona';

    signatures: createSakushaPersona.Signatures;
  };
  apiName: 'createSakushaPersona';
  type: 'action';
  unsanitizedApiName: 'create-sakusha-persona';
  osdkMetadata: typeof $osdkMetadata;
}

export const createSakushaPersona: createSakushaPersona = {
  apiName: 'createSakushaPersona',
  type: 'action',
  unsanitizedApiName: 'create-sakusha-persona',
  osdkMetadata: $osdkMetadata,
};
