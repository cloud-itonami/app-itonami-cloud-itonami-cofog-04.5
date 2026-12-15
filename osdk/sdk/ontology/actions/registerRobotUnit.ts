import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRobotUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedRegion: {
      displayName: 'AssignedRegion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    calibrationDate: {
      displayName: 'CalibrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    capabilityScore: {
      displayName: 'CapabilityScore';
      multiplicity: false;
      nullable: false;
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
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotSerial: {
      displayName: 'RobotSerial';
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
   * Adds a new inspection robot to the registry with capability profile, calibration state, and regional deployment assignment.
   */
  export interface Params {
    readonly assignedRegion?: ActionParam.PrimitiveType<'string'> | null;

    readonly calibrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly capabilityScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotSerial: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new inspection robot to the registry with capability profile, calibration state, and regional deployment assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRobotUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRobotUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new inspection robot to the registry with capability profile, calibration state, and regional deployment assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedRegion]
 * @param {ActionParam.PrimitiveType<"timestamp">} calibrationDate
 * @param {ActionParam.PrimitiveType<"double">} capabilityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployed]
 * @param {ActionParam.PrimitiveType<"string">} robotSerial
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRobotUnit extends ActionDefinition<registerRobotUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRobotUnit';
    description: 'Adds a new inspection robot to the registry with capability profile, calibration state, and regional deployment assignment.';
    displayName: 'Register Robot Unit';
    modifiedEntities: {
      RobotRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRobotUnit.ParamsDefinition;
    rid: 'ri.action.register-robot-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-robot-unit';

    signatures: registerRobotUnit.Signatures;
  };
  apiName: 'registerRobotUnit';
  type: 'action';
  unsanitizedApiName: 'register-robot-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRobotUnit: registerRobotUnit = {
  apiName: 'registerRobotUnit',
  type: 'action',
  unsanitizedApiName: 'register-robot-unit',
  osdkMetadata: $osdkMetadata,
};
