/**
 * Voice Recorder Module
 * Browser-based audio recording using MediaRecorder API
 */

class VoiceRecorder {
    constructor() {
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.audioBlob = null;
        this.isRecording = false;
        this.stream = null;
    }

    async initialize() {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            return true;
        } catch (error) {
            console.error('Microphone access denied:', error);
            showToast('Microphone access denied. Please allow microphone access.', 'error');
            return false;
        }
    }

    startRecording() {
        if (!this.stream) {
            showToast('Please initialize microphone first', 'error');
            return;
        }

        this.audioChunks = [];
        this.mediaRecorder = new MediaRecorder(this.stream);

        this.mediaRecorder.ondataavailable = (event) => {
            this.audioChunks.push(event.data);
        };

        this.mediaRecorder.onstop = () => {
            this.audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' });
            this.onRecordingComplete();
        };

        this.mediaRecorder.start();
        this.isRecording = true;
    }

    stopRecording() {
        if (this.mediaRecorder && this.isRecording) {
            this.mediaRecorder.stop();
            this.isRecording = false;
        }
    }

    onRecordingComplete() {
        // Create audio URL for preview
        const audioUrl = URL.createObjectURL(this.audioBlob);
        
        // Display audio player
        const audioPreview = document.getElementById('audioPreview');
        if (audioPreview) {
            audioPreview.innerHTML = `
                <div class="alert alert-success mt-3">
                    <i class="bi bi-check-circle"></i> Recording saved!
                    <audio controls class="w-100 mt-2">
                        <source src="${audioUrl}" type="audio/wav">
                    </audio>
                    <button type="button" class="btn btn-sm btn-danger mt-2" onclick="voiceRecorder.clearRecording()">
                        <i class="bi bi-trash"></i> Delete Recording
                    </button>
                </div>
            `;
        }
    }

    clearRecording() {
        this.audioBlob = null;
        this.audioChunks = [];
        const audioPreview = document.getElementById('audioPreview');
        if (audioPreview) {
            audioPreview.innerHTML = '';
        }
    }

    getAudioBlob() {
        return this.audioBlob;
    }

    cleanup() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
        }
    }
}

// Global instance
let voiceRecorder = new VoiceRecorder();

// Recording controls
let recordingTimer = null;
let recordingSeconds = 0;

async function initVoiceRecorder() {
    const initialized = await voiceRecorder.initialize();
    if (initialized) {
        showToast('Microphone ready!', 'success');
    }
}

function startRecording() {
    voiceRecorder.startRecording();
    
    // Update UI
    document.getElementById('startRecordBtn').style.display = 'none';
    document.getElementById('stopRecordBtn').style.display = 'inline-block';
    document.getElementById('recordingIndicator').style.display = 'inline-block';
    
    // Start timer
    recordingSeconds = 0;
    updateRecordingTimer();
    recordingTimer = setInterval(updateRecordingTimer, 1000);
    
    showToast('Recording started...', 'info');
}

function stopRecording() {
    voiceRecorder.stopRecording();
    
    // Update UI
    document.getElementById('startRecordBtn').style.display = 'inline-block';
    document.getElementById('stopRecordBtn').style.display = 'none';
    document.getElementById('recordingIndicator').style.display = 'none';
    
    // Stop timer
    clearInterval(recordingTimer);
    document.getElementById('recordingTime').textContent = '0:00';
    
    showToast('Recording stopped!', 'success');
}

function updateRecordingTimer() {
    recordingSeconds++;
    const minutes = Math.floor(recordingSeconds / 60);
    const seconds = recordingSeconds % 60;
    document.getElementById('recordingTime').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    voiceRecorder.cleanup();
});
