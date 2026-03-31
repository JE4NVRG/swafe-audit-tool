/**
 * Swafe Audit Tool - Vulnerability Detectors
 * Smart Contract Security Scanner for Code4rena
 */

import { reentrancyDetector } from './reentrancy.js';
import { accessControlDetector } from './access-control.js';
import { arithmeticDetector } from './arithmetic.js';
import { uncheckedCallsDetector } from './unchecked-calls.js';
import { timestampDetector } from './timestamp.js';
import { delegatecallDetector } from './delegatecall.js';
import { selfdestructDetector } from './selfdestruct.js';
import { storageCollisionDetector } from './storage-collision.js';
import { oracleManipulationDetector } from './oracle-manipulation.js';
import { flashLoanDetector } from './flash-loan.js';
import { dosDetector } from './dos.js';

export const detectors = [
  reentrancyDetector,
  accessControlDetector,
  arithmeticDetector,
  uncheckedCallsDetector,
  timestampDetector,
  delegatecallDetector,
  selfdestructDetector,
  storageCollisionDetector,
  oracleManipulationDetector,
  flashLoanDetector,
  dosDetector
];

export default detectors;
