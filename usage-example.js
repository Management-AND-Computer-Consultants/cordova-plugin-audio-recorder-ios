/**
 * Audio Recorder Plugin - Usage Examples
 * 
 * This file contains examples of how to use the new recordWithInterval function
 * in the cordova-plugin-audio-recorder.
 */

// Wait for Cordova to be ready
document.addEventListener('deviceready', function () {
    console.log('Cordova is ready!');

    // Example 1: Basic interval recording
    function basicIntervalRecording() {
        navigator.audioRecorder.recordWithInterval(
            function (result) {
                console.log('Basic recording completed!');
                console.log('Duration:', result.duration, 'seconds');
                console.log('File size:', result.fileSize, 'bytes');
                console.log('MIME type:', result.mimeType);

                // The result object contains:
                // - audioData: base64 encoded audio string
                // - audioBlob: data URL for direct use in audio elements
                // - filePath: path to the saved file
                // - duration: actual recording duration
                // - fileSize: size in bytes
                // - format: audio format (m4a, wav, caf)
                // - mimeType: MIME type for the format
            },
            function (error) {
                console.error('Basic recording failed:', error);
            },
            {
                duration: 10,  // Record for 10 seconds
                quality: 1,    // Medium quality
                format: 'm4a'  // M4A format
            }
        );
    }

    // Example 2: High-quality stereo recording
    function highQualityRecording() {
        navigator.audioRecorder.recordWithInterval(
            function (result) {
                console.log('High-quality recording completed!');

                // Create an audio element to play the recording
                const audio = new Audio(result.audioBlob);
                audio.controls = true;
                document.body.appendChild(audio);
            },
            function (error) {
                console.error('High-quality recording failed:', error);
            },
            {
                duration: 30,           // 30 seconds
                quality: 2,             // High quality
                format: 'm4a',          // M4A format
                sampleRate: 48000,      // 48kHz sample rate
                channels: 2,            // Stereo
                fileName: 'high_quality_recording.m4a'
            }
        );
    }

    // Example 3: Voice recording with low quality
    function voiceRecording() {
        navigator.audioRecorder.recordWithInterval(
            function (result) {
                console.log('Voice recording completed!');

                // Send to speech-to-text service
                sendToSpeechToText(result.audioData, result.mimeType);
            },
            function (error) {
                console.error('Voice recording failed:', error);
            },
            {
                duration: 15,           // 15 seconds
                quality: 0,             // Low quality (good for voice)
                format: 'm4a',          // M4A format
                sampleRate: 22050,      // 22kHz (sufficient for voice)
                channels: 1,            // Mono
                fileName: 'voice_message.m4a'
            }
        );
    }

    // Example 4: Upload to server
    function uploadRecording() {
        navigator.audioRecorder.recordWithInterval(
            function (result) {
                console.log('Recording ready for upload!');

                // Upload to server
                uploadToServer(result);
            },
            function (error) {
                console.error('Recording failed:', error);
            },
            {
                duration: 20,
                quality: 1,
                format: 'm4a',
                fileName: `recording_${Date.now()}.m4a`
            }
        );
    }

    // Example 5: Multiple recordings with different settings
    function multipleRecordings() {
        const recordings = [
            { duration: 5, quality: 0, format: 'm4a', name: 'short_voice' },
            { duration: 15, quality: 1, format: 'm4a', name: 'medium_audio' },
            { duration: 30, quality: 2, format: 'm4a', name: 'long_high_quality' }
        ];

        let currentIndex = 0;

        function recordNext() {
            if (currentIndex >= recordings.length) {
                console.log('All recordings completed!');
                return;
            }

            const config = recordings[currentIndex];
            console.log(`Starting recording ${currentIndex + 1}/${recordings.length}: ${config.name}`);

            navigator.audioRecorder.recordWithInterval(
                function (result) {
                    console.log(`Recording ${config.name} completed!`);
                    console.log('Result:', result);

                    // Store or process the result
                    storeRecording(result, config.name);

                    // Move to next recording
                    currentIndex++;
                    setTimeout(recordNext, 1000); // Wait 1 second between recordings
                },
                function (error) {
                    console.error(`Recording ${config.name} failed:`, error);
                    currentIndex++;
                    setTimeout(recordNext, 1000);
                },
                {
                    duration: config.duration,
                    quality: config.quality,
                    format: config.format,
                    fileName: `${config.name}_${Date.now()}.${config.format}`
                }
            );
        }

        recordNext();
    }

    // Helper function to upload to server
    function uploadToServer(result) {
        fetch('/api/upload-audio', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                audioData: result.audioData,
                mimeType: result.mimeType,
                duration: result.duration,
                fileSize: result.fileSize,
                format: result.format,
                fileName: result.fileName,
                timestamp: new Date().toISOString()
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log('Upload successful:', data);
            })
            .catch(error => {
                console.error('Upload failed:', error);
            });
    }

    // Helper function to send to speech-to-text service
    function sendToSpeechToText(audioData, mimeType) {
        fetch('/api/speech-to-text', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                audioData: audioData,
                mimeType: mimeType
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log('Transcription:', data.transcript);
            })
            .catch(error => {
                console.error('Speech-to-text failed:', error);
            });
    }

    // Helper function to store recording
    function storeRecording(result, name) {
        // Store in localStorage (for demo purposes)
        const recordings = JSON.parse(localStorage.getItem('recordings') || '[]');
        recordings.push({
            name: name,
            timestamp: new Date().toISOString(),
            duration: result.duration,
            fileSize: result.fileSize,
            format: result.format,
            mimeType: result.mimeType,
            audioData: result.audioData
        });
        localStorage.setItem('recordings', JSON.stringify(recordings));

        console.log(`Recording ${name} stored. Total recordings: ${recordings.length}`);
    }

    // Example 6: Permission handling
    function checkAndRequestPermission() {
        navigator.audioRecorder.checkPermission(
            function (status) {
                console.log('Permission status:', status);

                if (status === 'granted') {
                    console.log('Permission already granted. Ready to record.');
                    // You can now call any recording function
                } else {
                    console.log('Permission not granted. Requesting...');
                    navigator.audioRecorder.requestPermission(
                        function (newStatus) {
                            if (newStatus === 'granted') {
                                console.log('Permission granted! Ready to record.');
                            } else {
                                console.log('Permission denied. Cannot record audio.');
                            }
                        },
                        function (error) {
                            console.error('Permission request failed:', error);
                        }
                    );
                }
            },
            function (error) {
                console.error('Permission check failed:', error);
            }
        );
    }

    // Example 7: Check recording state before starting
    function safeRecording() {
        navigator.audioRecorder.getRecordingState(
            function (state) {
                console.log('Current recording state:', state);

                if (state.state === 'recording') {
                    console.log('Already recording. Please wait for completion.');
                } else {
                    console.log('Ready to record. Starting...');
                    basicIntervalRecording();
                }
            },
            function (error) {
                console.error('Failed to get recording state:', error);
            }
        );
    }

    // Example 8: Error handling with retry
    function recordingWithRetry(maxRetries = 3) {
        let retryCount = 0;

        function attemptRecording() {
            navigator.audioRecorder.recordWithInterval(
                function (result) {
                    console.log('Recording successful!');
                    console.log('Result:', result);
                },
                function (error) {
                    console.error(`Recording attempt ${retryCount + 1} failed:`, error);

                    retryCount++;
                    if (retryCount < maxRetries) {
                        console.log(`Retrying... (${retryCount}/${maxRetries})`);
                        setTimeout(attemptRecording, 1000); // Wait 1 second before retry
                    } else {
                        console.error('Max retries reached. Recording failed.');
                    }
                },
                {
                    duration: 10,
                    quality: 1,
                    format: 'm4a'
                }
            );
        }

        attemptRecording();
    }

    // Export functions for use in HTML
    window.audioRecorderExamples = {
        basicIntervalRecording,
        highQualityRecording,
        voiceRecording,
        uploadRecording,
        multipleRecordings,
        checkAndRequestPermission,
        safeRecording,
        recordingWithRetry
    };

    // Auto-check permission on load
    checkAndRequestPermission();
}, false);
