import React, { useState, useEffect } from "react";

function AudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioChunks, setAudioChunks] = useState([]);
  const [audioURL, setAudioURL] = useState("");

  // Initialize MediaRecorder when component mounts
  useEffect(() => {
    if (!mediaRecorder) {
      navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((stream) => {
          const recorder = new MediaRecorder(stream);
          setMediaRecorder(recorder);
        })
        .catch((error) => {
          console.error("Error accessing microphone: ", error);
        });
    }
  }, [mediaRecorder]);

  const startRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== "recording") {
      setAudioChunks([]); // Reset chunks before recording
      mediaRecorder.start();
      setIsRecording(true);
      // console.log("Recording started!");

      mediaRecorder.ondataavailable = (event) => {
        // console.log("Data available: ", event.data);
        setAudioChunks((prevChunks) => [...prevChunks, event.data]);
      };
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
      setIsRecording(false);
      // console.log("Recording stopped!");

      mediaRecorder.onstop = () => {
        // Create a Blob from the recorded chunks
        if (audioChunks.length > 0) {
          const audioBlob = new Blob(audioChunks, { type: "audio/wav" });
          // console.log("Audio Blob created: ", audioBlob);

          // Create a URL from the Blob
          const audioUrl = URL.createObjectURL(audioBlob);
          setAudioURL(audioUrl);
          // console.log("Audio URL: ", audioUrl);
        } else {
          console.warn("No audio chunks available!");
        }
      };
    }
  };

  return (
    <div>
      <h1>Audio Recorder</h1>
      <button onClick={startRecording} disabled={isRecording}>
        Start Recording
      </button>
      <button onClick={stopRecording} disabled={!isRecording}>
        Stop Recording
      </button>

      {audioURL && (
        <div>
          <h3>Recorded Audio:</h3>
          <audio controls>
            <source src={audioURL} type="audio/wav" />
            Your browser does not support the audio element.
          </audio>
          <p>
            <a href={audioURL} download="recording.wav">
              Download Audio
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

export default AudioRecorder;
