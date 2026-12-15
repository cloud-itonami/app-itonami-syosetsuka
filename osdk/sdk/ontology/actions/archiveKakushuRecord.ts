import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveKakushuRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checksum: {
      displayName: 'Checksum';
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
    isArchived: {
      displayName: 'IsArchived';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    storedAt: {
      displayName: 'StoredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    storeKey: {
      displayName: 'StoreKey';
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
   * Marks a Kakushu store record as archived after its associated chapter has been published.
   */
  export interface Params {
    readonly checksum: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isArchived?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payloadSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly storedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly storeKey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a Kakushu store record as archived after its associated chapter has been published.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveKakushuRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveKakushuRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a Kakushu store record as archived after its associated chapter has been published.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checksum
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isArchived]
 * @param {ActionParam.PrimitiveType<"integer">} payloadSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [storedAt]
 * @param {ActionParam.PrimitiveType<"string">} storeKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface archiveKakushuRecord extends ActionDefinition<archiveKakushuRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveKakushuRecord';
    description: 'Marks a Kakushu store record as archived after its associated chapter has been published.';
    displayName: 'Archive Store Record';
    modifiedEntities: {
      KakushuStore: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveKakushuRecord.ParamsDefinition;
    rid: 'ri.action.archive-kakushu-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-kakushu-record';

    signatures: archiveKakushuRecord.Signatures;
  };
  apiName: 'archiveKakushuRecord';
  type: 'action';
  unsanitizedApiName: 'archive-kakushu-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveKakushuRecord: archiveKakushuRecord = {
  apiName: 'archiveKakushuRecord',
  type: 'action',
  unsanitizedApiName: 'archive-kakushu-record',
  osdkMetadata: $osdkMetadata,
};
