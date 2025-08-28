/**
 * Audio Recorder plugin for Cordova
 */

declare namespace AudioRecorder {
    /**
     * Audio quality constants
     */
    enum Quality {
        LOW = 0,
        MEDIUM = 1,
        HIGH = 2
    }

    /**
     * Audio format constants
     */
    enum Format {
        WAV = 'wav',
        M4A = 'm4a',
        CAF = 'caf'
    }

    /**
     * Audio source constants
     */
    enum Source {
        MICROPHONE = 'microphone',
        SYSTEM = 'system'
    }

    /**
     * Recording state constants
     */
    enum State {
        STOPPED = 'stopped',
        RECORDING = 'recording',
        PAUSED = 'paused'
    }

    /**
     * Audio recording options
     */
    interface AudioRecorderOptions {
        quality?: Quality;
        format?: Format;
        sampleRate?: number;
        channels?: number;
        maxDuration?: number;
        fileName?: string;
        saveToLibrary?: boolean;
    }

    /**
     * Audio recording result
     */
    interface AudioRecorderResult {
        audioData: string; // Base64 encoded audio data
        audioBlob: string; // Blob URL for the audio data
        filePath: string; // File path of the saved audio
        duration: number; // Duration of the recording in seconds
        fileSize: number; // Size of the audio file in bytes
    }
}

declare namespace navigator {
    interface AudioRecorder {
        // Constants
        Quality: typeof AudioRecorder.Quality;
        Format: typeof AudioRecorder.Format;
        Source: typeof AudioRecorder.Source;
        State: typeof AudioRecorder.State;

        // Methods
        startRecording(
            successCallback: (result: AudioRecorder.AudioRecorderResult) => void,
            errorCallback: (error: string) => void,
            options?: AudioRecorder.AudioRecorderOptions
        ): void;

        stopRecording(
            successCallback: (result: AudioRecorder.AudioRecorderResult) => void,
            errorCallback: (error: string) => void
        ): void;

        pauseRecording(
            successCallback: (message: string) => void,
            errorCallback: (error: string) => void
        ): void;

        resumeRecording(
            successCallback: (message: string) => void,
            errorCallback: (error: string) => void
        ): void;

        getRecordingState(
            successCallback: (state: string) => void,
            errorCallback: (error: string) => void
        ): void;

        convertToBlob(
            filePath: string,
            successCallback: (result: AudioRecorder.AudioRecorderResult) => void,
            errorCallback: (error: string) => void
        ): void;

        requestPermission(
            successCallback: (message: string) => void,
            errorCallback: (error: string) => void
        ): void;

        checkPermission(
            successCallback: (permission: string) => void,
            errorCallback: (error: string) => void
        ): void;
    }

    var audioRecorder: AudioRecorder;
} 