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

var argscheck = require('cordova/argscheck');
var exec = require('cordova/exec');

// Try to load AudioRecorder constants, fallback to inline definition if module not found
var AudioRecorder;
try {
    AudioRecorder = require('./AudioRecorderConstants');
} catch (e) {
    // Fallback constants if module loading fails
    AudioRecorder = {
        Quality: {
            LOW: 0,
            MEDIUM: 1,
            HIGH: 2
        },
        Format: {
            WAV: 'wav',
            M4A: 'm4a',
            CAF: 'caf'
        },
        Source: {
            MICROPHONE: 'microphone',
            SYSTEM: 'system'
        },
        State: {
            STOPPED: 'stopped',
            RECORDING: 'recording',
            PAUSED: 'paused'
        }
    };
}

/**
 * @namespace navigator
 */

/**
 * @exports audioRecorder
 */
var audioRecorderExport = {};

// Tack on the AudioRecorder Constants to the base audioRecorder plugin.
for (var key in AudioRecorder) {
    audioRecorderExport[key] = AudioRecorder[key];
}

/**
 * Callback function that provides an error message.
 * @callback module:audioRecorder.onError
 * @param {string} message - The message is provided by the device's native code.
 */

/**
 * Callback function that provides the audio data.
 * @callback module:audioRecorder.onSuccess
 * @param {Object} result - Object containing audio data and metadata
 * @param {string} result.audioData - Base64 encoding of the audio data
 * @param {string} result.audioBlob - Blob URL of the audio data
 * @param {string} result.filePath - File path of the saved audio
 * @param {number} result.duration - Duration of the recording in seconds
 * @param {number} result.fileSize - Size of the audio file in bytes
 */

/**
 * Optional parameters to customize the audio recording settings.
 * @typedef module:audioRecorder.AudioRecorderOptions
 * @type {Object}
 * @property {module:AudioRecorder.Quality} [quality=MEDIUM] - Quality of the recorded audio
 * @property {module:AudioRecorder.Format} [format=WAV] - Format of the recorded audio
 * @property {number} [sampleRate=44100] - Sample rate in Hz
 * @property {number} [channels=1] - Number of audio channels (1 for mono, 2 for stereo)
 * @property {number} [maxDuration=300] - Maximum recording duration in seconds
 * @property {string} [fileName] - Custom filename for the recorded audio
 * @property {boolean} [saveToLibrary=false] - Save the audio to the device's audio library
 */

/**
 * @description Starts recording audio from the device's microphone.
 * The audio is recorded in WAV format and can be converted to a blob for API transmission.
 *
 * @param {module:audioRecorder.onSuccess} successCallback - Function to call when recording starts successfully
 * @param {module:audioRecorder.onError} errorCallback - Function to call when recording fails
 * @param {module:audioRecorder.AudioRecorderOptions} options - Optional parameters for recording
 */
audioRecorderExport.startRecording = function (successCallback, errorCallback, options) {
    argscheck.checkArgs('fFO', 'AudioRecorder.startRecording', arguments);

    var defaultOptions = {
        quality: AudioRecorder.Quality.MEDIUM,
        format: AudioRecorder.Format.WAV,
        sampleRate: 44100,
        channels: 1,
        maxDuration: 300,
        fileName: null,
        saveToLibrary: false
    };

    var finalOptions = Object.assign({}, defaultOptions, options);

    exec(successCallback, errorCallback, 'AudioRecorder', 'startRecording', [finalOptions]);
};

/**
 * @description Stops the current audio recording and returns the recorded audio data.
 *
 * @param {module:audioRecorder.onSuccess} successCallback - Function to call when recording stops successfully
 * @param {module:audioRecorder.onError} errorCallback - Function to call when stopping fails
 */
audioRecorderExport.stopRecording = function (successCallback, errorCallback) {
    argscheck.checkArgs('ff', 'AudioRecorder.stopRecording', arguments);

    exec(successCallback, errorCallback, 'AudioRecorder', 'stopRecording', []);
};

/**
 * @description Pauses the current audio recording.
 *
 * @param {module:audioRecorder.onSuccess} successCallback - Function to call when recording pauses successfully
 * @param {module:audioRecorder.onError} errorCallback - Function to call when pausing fails
 */
audioRecorderExport.pauseRecording = function (successCallback, errorCallback) {
    argscheck.checkArgs('ff', 'AudioRecorder.pauseRecording', arguments);

    exec(successCallback, errorCallback, 'AudioRecorder', 'pauseRecording', []);
};

/**
 * @description Resumes a paused audio recording.
 *
 * @param {module:audioRecorder.onSuccess} successCallback - Function to call when recording resumes successfully
 * @param {module:audioRecorder.onError} errorCallback - Function to call when resuming fails
 */
audioRecorderExport.resumeRecording = function (successCallback, errorCallback) {
    argscheck.checkArgs('ff', 'AudioRecorder.resumeRecording', arguments);

    exec(successCallback, errorCallback, 'AudioRecorder', 'resumeRecording', []);
};

/**
 * @description Gets the current recording state.
 *
 * @param {Function} successCallback - Function to call with the current state
 * @param {module:audioRecorder.onError} errorCallback - Function to call when getting state fails
 */
audioRecorderExport.getRecordingState = function (successCallback, errorCallback) {
    argscheck.checkArgs('ff', 'AudioRecorder.getRecordingState', arguments);

    exec(successCallback, errorCallback, 'AudioRecorder', 'getRecordingState', []);
};

/**
 * @description Converts audio file to blob format for API transmission.
 *
 * @param {string} filePath - Path to the audio file
 * @param {module:audioRecorder.onSuccess} successCallback - Function to call when conversion succeeds
 * @param {module:audioRecorder.onError} errorCallback - Function to call when conversion fails
 */
audioRecorderExport.convertToBlob = function (filePath, successCallback, errorCallback) {
    argscheck.checkArgs('sff', 'AudioRecorder.convertToBlob', arguments);

    exec(successCallback, errorCallback, 'AudioRecorder', 'convertToBlob', [filePath]);
};

/**
 * @description Requests microphone permission.
 *
 * @param {Function} successCallback - Function to call when permission is granted
 * @param {module:audioRecorder.onError} errorCallback - Function to call when permission is denied
 */
audioRecorderExport.requestPermission = function (successCallback, errorCallback) {
    argscheck.checkArgs('ff', 'AudioRecorder.requestPermission', arguments);

    exec(successCallback, errorCallback, 'AudioRecorder', 'requestPermission', []);
};

/**
 * @description Checks if microphone permission is granted.
 *
 * @param {Function} successCallback - Function to call with permission status
 * @param {module:audioRecorder.onError} errorCallback - Function to call when check fails
 */
audioRecorderExport.checkPermission = function (successCallback, errorCallback) {
    argscheck.checkArgs('ff', 'AudioRecorder.checkPermission', arguments);

    exec(successCallback, errorCallback, 'AudioRecorder', 'checkPermission', []);
};

/**
 * Optional parameters for interval recording.
 * @typedef module:audioRecorder.IntervalRecordingOptions
 * @type {Object}
 * @property {number} duration - Duration of recording in seconds
 * @property {module:AudioRecorder.Quality} [quality=MEDIUM] - Quality of the recorded audio
 * @property {module:AudioRecorder.Format} [format=M4A] - Format of the recorded audio
 * @property {number} [sampleRate=44100] - Sample rate in Hz
 * @property {number} [channels=1] - Number of audio channels (1 for mono, 2 for stereo)
 * @property {string} [fileName] - Custom filename for the recorded audio
 */

/**
 * @description Records audio for a specified duration and returns base64 data with MIME type.
 * The recording automatically stops after the specified duration.
 *
 * @param {module:audioRecorder.onSuccess} successCallback - Function to call when recording completes successfully
 * @param {module:audioRecorder.onError} errorCallback - Function to call when recording fails
 * @param {module:audioRecorder.IntervalRecordingOptions} options - Recording options including duration
 */
audioRecorderExport.recordWithInterval = function (successCallback, errorCallback, options) {
    argscheck.checkArgs('fFO', 'AudioRecorder.recordWithInterval', arguments);

    var defaultOptions = {
        quality: AudioRecorder.Quality.MEDIUM,
        format: AudioRecorder.Format.M4A,
        sampleRate: 44100,
        channels: 1,
        fileName: null
    };

    var finalOptions = Object.assign({}, defaultOptions, options);

    // Validate duration
    if (!finalOptions.duration || finalOptions.duration <= 0) {
        if (errorCallback) {
            errorCallback('Duration must be greater than 0 seconds');
        }
        return;
    }

    exec(successCallback, errorCallback, 'AudioRecorder', 'recordWithInterval', [finalOptions]);
};

module.exports = audioRecorderExport; 