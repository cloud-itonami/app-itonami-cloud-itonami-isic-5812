import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagPrivacyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedRecordId: {
      displayName: 'AffectedRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    concernType: {
      displayName: 'ConcernType';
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
    flagId: {
      displayName: 'FlagId';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    raisedTimestamp: {
      displayName: 'RaisedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severity: {
      displayName: 'Severity';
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
   * Raise a privacy concern flag on a directory listing record or subscriber list for governor review. Does not directly resolve compliance decisions.
   */
  export interface Params {
    readonly affectedRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly raisedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raise a privacy concern flag on a directory listing record or subscriber list for governor review. Does not directly resolve compliance decisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagPrivacyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagPrivacyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Raise a privacy concern flag on a directory listing record or subscriber list for governor review. Does not directly resolve compliance decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [affectedRecordId]
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flagId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [raisedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagPrivacyConcern extends ActionDefinition<flagPrivacyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagPrivacyConcern';
    description: 'Raise a privacy concern flag on a directory listing record or subscriber list for governor review. Does not directly resolve compliance decisions.';
    displayName: 'Flag Privacy Concern';
    modifiedEntities: {
      PrivacyConcernFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: flagPrivacyConcern.ParamsDefinition;
    rid: 'ri.action.flag-privacy-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-privacy-concern';

    signatures: flagPrivacyConcern.Signatures;
  };
  apiName: 'flagPrivacyConcern';
  type: 'action';
  unsanitizedApiName: 'flag-privacy-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagPrivacyConcern: flagPrivacyConcern = {
  apiName: 'flagPrivacyConcern',
  type: 'action',
  unsanitizedApiName: 'flag-privacy-concern',
  osdkMetadata: $osdkMetadata,
};
