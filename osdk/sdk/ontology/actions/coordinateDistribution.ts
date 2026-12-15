import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateDistribution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    channelType: {
      displayName: 'ChannelType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coordinationId: {
      displayName: 'CoordinationId';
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
    deliveryStatus: {
      displayName: 'DeliveryStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dispatchedTimestamp: {
      displayName: 'DispatchedTimestamp';
      multiplicity: false;
      nullable: true;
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
    linkedOperationId: {
      displayName: 'LinkedOperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recipientCount: {
      displayName: 'RecipientCount';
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
   * Propose distribution coordination for an approved publication operation to a specified channel. Available in Phase 2+ with approval gating.
   */
  export interface Params {
    readonly channelType: ActionParam.PrimitiveType<'string'>;

    readonly coordinationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly dispatchedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly linkedOperationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recipientCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose distribution coordination for an approved publication operation to a specified channel. Available in Phase 2+ with approval gating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateDistribution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateDistribution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose distribution coordination for an approved publication operation to a specified channel. Available in Phase 2+ with approval gating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} channelType
 * @param {ActionParam.PrimitiveType<"string">} coordinationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deliveryStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [linkedOperationId]
 * @param {ActionParam.PrimitiveType<"integer">} recipientCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateDistribution extends ActionDefinition<coordinateDistribution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateDistribution';
    description: 'Propose distribution coordination for an approved publication operation to a specified channel. Available in Phase 2+ with approval gating.';
    displayName: 'Coordinate Distribution';
    modifiedEntities: {
      DistributionCoordination: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateDistribution.ParamsDefinition;
    rid: 'ri.action.coordinate-distribution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-distribution';

    signatures: coordinateDistribution.Signatures;
  };
  apiName: 'coordinateDistribution';
  type: 'action';
  unsanitizedApiName: 'coordinate-distribution';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateDistribution: coordinateDistribution = {
  apiName: 'coordinateDistribution',
  type: 'action',
  unsanitizedApiName: 'coordinate-distribution',
  osdkMetadata: $osdkMetadata,
};
