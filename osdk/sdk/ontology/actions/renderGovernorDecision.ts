import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorTrustScore: {
      displayName: 'AdvisorTrustScore';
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
    decidedTimestamp: {
      displayName: 'DecidedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorChecksPassed: {
      displayName: 'GovernorChecksPassed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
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
   * Record the governor's decision (commit, hold, or escalate) on a proposed publication operation after completing all three hard checks.
   */
  export interface Params {
    readonly advisorTrustScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorChecksPassed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the governor's decision (commit, hold, or escalate) on a proposed publication operation after completing all three hard checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the governor's decision (commit, hold, or escalate) on a proposed publication operation after completing all three hard checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [advisorTrustScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [governorChecksPassed]
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderGovernorDecision extends ActionDefinition<renderGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderGovernorDecision';
    description: "Record the governor's decision (commit, hold, or escalate) on a proposed publication operation after completing all three hard checks.";
    displayName: 'Render Governor Decision';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: renderGovernorDecision.ParamsDefinition;
    rid: 'ri.action.render-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-governor-decision';

    signatures: renderGovernorDecision.Signatures;
  };
  apiName: 'renderGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'render-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderGovernorDecision: renderGovernorDecision = {
  apiName: 'renderGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'render-governor-decision',
  osdkMetadata: $osdkMetadata,
};
