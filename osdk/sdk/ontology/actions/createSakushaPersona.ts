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
    generationCount: {
      displayName: 'GenerationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    lastActiveAt: {
      displayName: 'LastActiveAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    penName: {
      displayName: 'PenName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    styleSeed: {
      displayName: 'StyleSeed';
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
   * Registers a new AI author persona with a deterministic style seed for content generation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generationCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastActiveAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly penName: ActionParam.PrimitiveType<'string'>;

    readonly styleSeed: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new AI author persona with a deterministic style seed for content generation.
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
 * Registers a new AI author persona with a deterministic style seed for content generation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} generationCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastActiveAt]
 * @param {ActionParam.PrimitiveType<"string">} penName
 * @param {ActionParam.PrimitiveType<"string">} styleSeed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createSakushaPersona extends ActionDefinition<createSakushaPersona.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createSakushaPersona';
    description: 'Registers a new AI author persona with a deterministic style seed for content generation.';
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
