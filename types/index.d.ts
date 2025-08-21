// Ambient module for 'three-ik' public API.
// Based on project JSDoc & README examples.

declare module 'three-ik' {
  import { Bone, Object3D, Object3D as _O3D, Color } from 'three';

  /** Root IK container */
  export class IK {
    add(chain: IKChain): void;
    solve(): void;
    getRootBone(): Bone;
  }

  /** Ordered chain of joints */
  export class IKChain {
    constructor();
    add(joint: IKJoint | Bone, config?: { target?: Object3D | null }): void;
    connect(chain: IKChain): void;
  }

  /** Joint wrapping a THREE.Bone with optional constraints */
  export class IKJoint {
    constructor(bone: Bone, config?: { constraints?: IKConstraint[] });
  }

  /** Marker interface for constraints */
  export interface IKConstraint {}

  /** Spherical (cone) limit; angle in degrees */
  export class IKBallConstraint implements IKConstraint {
    constructor(angle: number);
  }

  /** Scene helper to visualize chains/bones/axes */
  export class IKHelper extends _O3D {
    constructor(
      ik: IK,
      config?: {
        color?: Color;
        showBones?: boolean;
        showAxes?: boolean;
        wireframe?: boolean;
        axesSize?: number;
        boneSize?: number;
      }
    );
  }
}
