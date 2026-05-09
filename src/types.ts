/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Disease {
  name: string;
  confidence: number;
  treatments: string[];
}

export interface AnalysisResult {
  plantName: string;
  isHealthy: boolean;
  diseases: Disease[];
  confidenceScore: number;
  description: string;
  careTips: string[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
