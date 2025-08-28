/*
 *
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 *
*/

/**
 * Audio Recorder plugin constants
 */

var AudioRecorder = {};

/**
 * Audio quality constants
 */
AudioRecorder.Quality = {
    LOW: 0,
    MEDIUM: 1,
    HIGH: 2
};

/**
 * Audio format constants
 */
AudioRecorder.Format = {
    AAC: 'aac',  // Primary format for iOS
    M4A: 'm4a',  // AAC in M4A container (recommended)
    WAV: 'wav',  // Fallback format
    CAF: 'caf'   // Core Audio Format
};

/**
 * Audio source constants
 */
AudioRecorder.Source = {
    MICROPHONE: 'microphone',
    SYSTEM: 'system'
};

/**
 * Recording state constants
 */
AudioRecorder.State = {
    STOPPED: 'stopped',
    RECORDING: 'recording',
    PAUSED: 'paused'
};

// Export for both CommonJS and global usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AudioRecorder;
} else if (typeof window !== 'undefined') {
    window.AudioRecorder = AudioRecorder;
} 