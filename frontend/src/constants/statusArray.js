export const statusArray = {
  null: {
    message: "Last Call Was Completed",
    icon: "arrowGif",
    color: "black",
  },
  "": {
    message: "Last Call Was Completed",
    icon: "arrowGif",
    color: "black",
  },
  Dialing: { message: "Dialing.....", icon: "arrowGif", color: "black" },
  Ringing: { message: "Ringing", icon: "ringingGif", color: "black" },
  Answered: { message: "Call In Progress", icon: "arrowGif", color: "green" },
  Disconnected: {
    message: "Call Ended",
    icon: "disconnectedGif",
    color: "red",
  },
  queued: { message: "Dialing", icon: "arrowGif", color: "black" },
  ringing: { message: "Ringing", icon: "ringingGif", color: "black" },
  "in-progress": {
    message: "Call In Progress",
    icon: "arrowGif",
    color: "green",
  },
  completed: { message: "Call Ended", icon: "disconnectedGif", color: "red" },
  busy: { message: "Busy", icon: "busyGif", color: "yellow" },
  failed: { message: "Unable to connect", icon: "failedGif", color: "red" },
  "no-answer": { message: "No Answer", icon: "noAnswerGif", color: "red" },
  canceled: { message: "Call Disconnected", icon: "failedGif", color: "red" },
  connected: { message: "Call Connected", icon: "failedGif", color: "green" },
};
